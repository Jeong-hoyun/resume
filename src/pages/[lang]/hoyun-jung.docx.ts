import type { APIRoute } from 'astro';
import { experimental_AstroContainer } from 'astro/container';
import CombinedContent from '../../components/CombinedContent.astro';
import { languages, path, translator, type Language } from '../../lib/i18n';
import { createCombinedWord } from '../../lib/combined-word';

export function getStaticPaths() {
  return languages.map(lang => ({ params: { lang } }));
}

export const GET: APIRoute = async ({ params, site }) => {
  const lang = params.lang as Language;
  const container = await experimental_AstroContainer.create();
  const html = await container.renderToString(CombinedContent, { props: { lang } });
  const title = translator(lang)('name');
  const documentUrl = site && new URL(path(lang, 'pdf'), site);
  const file = await createCombinedWord(html, lang, title, documentUrl);

  return new Response(new Uint8Array(file), {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'Content-Disposition': 'attachment; filename="hoyun-jung.docx"',
    },
  });
};

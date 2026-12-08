import { timingSafeEqual } from 'node:crypto';
import { applications } from '../../content/applications/index.mjs';
import { verifyApplicationToken } from '../../content/applications/links.mjs';
import translations from '../../content/generated/translations.json' with { type: 'json' };
import { messages } from '../../content/messages.mjs';
import { companies, profile, projects } from '../../content/projects.mjs';

export const config = {
  path: ['/apply/:token', '/apply/:token/'],
};

const headers = {
  'Cache-Control': 'private, no-store',
  'Netlify-CDN-Cache-Control': 'no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
};
const tokenPattern = /^[a-f0-9]{64}(?![\s\S])/;
const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

function renderProjects(entries) {
  return `<section>
    <h2>관련 프로젝트</h2>
    ${entries.map(({ project, label, detail }) => {
      const { tags } = projects.find(({ id }) => id === project);
      const titleKey = `project.${project}.title`;
      const title = translations.ko?.[titleKey] || messages[titleKey].ko;
      return `<article>
        <p class="label">${escapeHtml(label)}</p>
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(detail)}</p>
        <p class="tags">${tags.map(escapeHtml).join(' · ')}</p>
        <a href="/ko/career/#${encodeURIComponent(project)}">경력기술서에서 사례 보기</a>
      </article>`;
    }).join('')}
  </section>`;
}

function renderApplication(application) {
  const team = [application.company, application.team].filter(Boolean).join(' ');
  const title = escapeHtml(`${team} ${application.role} 지원`);
  const printResume = application.printResume;
  const career = printResume ? `<section class="print-career">
    <h2>경력</h2>
    <ul>${companies.map(({ id, start, end }) => `<li>
      <strong>${escapeHtml(translations.ko[`company.${id}`])}</strong>
      <span>${escapeHtml(translations.ko[`company.${id}.role`])}</span>
      <span>${escapeHtml(start.replace('-', '.'))} - ${escapeHtml(end.replace('-', '.'))}</span>
    </li>`).join('')}</ul>
  </section>` : '';
  return `<!doctype html>
<html lang="ko"${printResume ? ' class="compact-application"' : ''}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow, noarchive">
  <title>${title} | 정호윤</title>
  <style>
    :root { color: #20314c; background: #f3f6fa; font: 16px/1.75 "IBM Plex Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif; }
    * { box-sizing: border-box; }
    body { margin: 0; }
    .sheet { max-width: 920px; margin: clamp(0px, 4vw, 48px) auto; padding: clamp(20px, 6vw, 72px); background: #fff; }
    header { border-top: 4px solid #345cce; padding-top: 22px; }
    h1, h2, h3, p { margin: 0; overflow-wrap: anywhere; word-break: keep-all; }
    h1 { font-size: clamp(1.9rem, 5.5vw, 3.2rem); line-height: 1.25; letter-spacing: -.055em; margin-block: 8px 18px; }
    h2 { font-size: 1.4rem; }
    h3 { font-size: 1.13rem; }
    p { margin-top: 8px; }
    .label, .tags { font-size: .875rem; color: #5c6b7e; }
    section { margin-top: 30px; padding-top: 24px; border-top: 1px solid #dfe5ee; }
    article { margin-top: 18px; padding-left: 16px; border-left: 3px solid #dfe5ee; }
    article + article { margin-top: 24px; }
    article a { display: inline-block; margin-top: 6px; font-size: .875rem; }
    a { color: #345cce; text-underline-offset: .2em; }
    a:focus-visible { outline: 2px solid #345cce; outline-offset: 3px; }
    footer { margin-top: 34px; border-top: 1px solid #dfe5ee; }
    .print-contact { display: none; }
    .print-career ul { padding: 0; margin: 8px 0 0; list-style: none; }
    .print-career li { display: flex; flex-wrap: wrap; gap: 0 12px; }
    .print-career li + li { margin-top: 5px; }
    @page compact-application { size: A4; margin: 16mm 17mm; }
    @media print {
      .compact-application { color: #18212b; background: #fff; font: 11.5pt/1.5 "Apple SD Gothic Neo", "Malgun Gothic", sans-serif; }
      .compact-application .sheet { page: compact-application; max-width: none; margin: 0; padding: 0; }
      .compact-application header { border-top: 0; padding-top: 0; }
      .compact-application h1 { font-size: 18pt; margin-block: 1mm 3mm; }
      .compact-application h2 { font-size: 12.5pt; }
      .compact-application h3 { font-size: 11.5pt; }
      .compact-application h2 { break-after: avoid; }
      .compact-application section { margin-top: 5mm; padding-top: 2mm; }
      .compact-application article { margin-top: 3mm; border: 0; padding: 0; break-inside: avoid; }
      .compact-application p { margin-top: 1mm; }
      .compact-application .label { font-size: 10pt; }
      .compact-application article .label, .compact-application .tags,
      .compact-application article a, .compact-application .screen-contact { display: none; }
      .compact-application footer { margin-top: 5mm; padding-top: 1mm; font-size: 10pt; }
      .compact-application .print-contact { display: block; }
    }
  </style>
</head>
<body>
<main class="sheet">
  <header>
    <p class="label">${escapeHtml(application.heading ?? `${team} 지원`)}</p>
    <h1>정호윤 | 프론트엔드 개발자</h1>
    <p>${escapeHtml(application.intro)}</p>
  </header>
  ${renderProjects(application.cases)}
  ${career}
  <footer>
    <p class="screen-contact"><a href="/ko/resume/">전체 이력서 보기</a></p>
    ${printResume ? `<p class="print-contact"><a href="${escapeHtml(profile.github)}">${escapeHtml(profile.github.replace('https://', ''))}</a></p>` : ''}
  </footer>
</main>
</body>
</html>`;
}

export default function handler(request, context) {
  if (!['GET', 'HEAD'].includes(request.method)) {
    return new Response(null, { status: 405, headers: { ...headers, Allow: 'GET, HEAD' } });
  }

  const token = context.params.token;
  const application = tokenPattern.test(token)
    ? applications.find(({ tokenEnv }) => {
      const expected = tokenEnv && process.env[tokenEnv];
      return tokenPattern.test(expected) && timingSafeEqual(Buffer.from(token), Buffer.from(expected));
    })
    : verifyApplicationToken(token, applications, process.env.APPLICATION_SIGNING_KEY);

  if (!application) {
    return new Response(request.method === 'HEAD' ? null : '지원서 링크를 확인해 주세요.', {
      status: 404,
      headers: { ...headers, 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  return new Response(request.method === 'HEAD' ? null : renderApplication(application), {
    headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' },
  });
}

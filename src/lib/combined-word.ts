import {
  Document, ExternalHyperlink, HeadingLevel, Packer, Paragraph,
  Table, TableCell, TableRow, TextRun, WidthType,
} from 'docx';
import { parseFragment, type DefaultTreeAdapterTypes } from 'parse5';
import type { Language } from './i18n';

type Node = DefaultTreeAdapterTypes.ChildNode;
type Element = DefaultTreeAdapterTypes.Element;
type Inline = TextRun | ExternalHyperlink;
type Block = Paragraph | Table;

const headings = {
  h1: HeadingLevel.HEADING_1,
  h2: HeadingLevel.HEADING_2,
  h3: HeadingLevel.HEADING_3,
  h4: HeadingLevel.HEADING_4,
} as const;
const excludedTags = new Set(['button', 'script', 'style', 'svg', 'template']);
const excludedClasses = new Set(['hero-art', 'code-actions', 'evidence-link', 'contact-placeholder']);
const inlineTags = new Set(['a', 'b', 'br', 'code', 'em', 'i', 'small', 'span', 'strong']);

function isElement(node: DefaultTreeAdapterTypes.Node | null): node is Element {
  return node !== null && 'tagName' in node;
}

function attribute(element: Element, name: string) {
  return element.attrs.find(attr => attr.name === name)?.value;
}

function hasClass(element: Element, name: string) {
  return attribute(element, 'class')?.split(/\s+/).includes(name) ?? false;
}

function excluded(element: Element) {
  return excludedTags.has(element.tagName) ||
    attribute(element, 'aria-hidden') === 'true' ||
    [...excludedClasses].some(name => hasClass(element, name));
}

function elements(nodes: Node[], tagName: string): Element[] {
  return nodes.filter(isElement).flatMap(node =>
    node.tagName === tagName ? [node] : elements(node.childNodes, tagName));
}

function plainText(nodes: Node[]): string {
  return nodes.map(node => {
    if ('value' in node) return node.value;
    if (!isElement(node) || excluded(node)) return '';
    return node.tagName === 'br' ? '\n' : plainText(node.childNodes);
  }).join('');
}

function linkTarget(href: string, documentUrl?: URL) {
  if (!href || href.startsWith('#')) return;
  try {
    const url = new URL(href, documentUrl);
    if (['http:', 'https:', 'mailto:'].includes(url.protocol)) return url.href;
  } catch {
    // Relative links require a configured site URL.
  }
}

function inlineRuns(nodes: Node[], documentUrl?: URL, bold = false, italics = false): Inline[] {
  return nodes.flatMap<Inline>(node => {
    if ('value' in node) {
      return [new TextRun({ text: node.value.replace(/\s+/g, ' '), bold, italics })];
    }
    if (!isElement(node) || excluded(node)) return [];
    if (node.tagName === 'br') return [new TextRun({ break: 1 })];

    if (node.tagName === 'a') {
      const link = linkTarget(attribute(node, 'href') ?? '', documentUrl);
      if (link) {
        return [new ExternalHyperlink({
          link,
          children: [new TextRun({ text: plainText(node.childNodes).trim(), style: 'Hyperlink', bold, italics })],
        })];
      }
    }

    return inlineRuns(node.childNodes, documentUrl,
      bold || ['b', 'strong'].includes(node.tagName),
      italics || ['em', 'i'].includes(node.tagName));
  });
}

function wordBlocks(nodes: Node[], documentUrl?: URL): Block[] {
  const blocks: Block[] = [];
  let pending: Node[] = [];

  function flush() {
    if (plainText(pending).trim()) {
      blocks.push(new Paragraph({ children: inlineRuns(pending, documentUrl) }));
    }
    pending = [];
  }

  for (const node of nodes) {
    if (!isElement(node)) {
      if ('value' in node) pending.push(node);
      continue;
    }
    if (excluded(node)) continue;
    if (inlineTags.has(node.tagName) && node.childNodes.every(child =>
      !isElement(child) || inlineTags.has(child.tagName))) {
      if (pending.length && node.tagName !== 'br' && !hasClass(node, 'line')) {
        const previous = pending.at(-1);
        if (previous && isElement(previous) && previous.tagName !== 'br') {
          pending.push({ nodeName: '#text', value: ' ', parentNode: node.parentNode });
        }
      }
      pending.push(node);
      continue;
    }

    flush();
    const heading = headings[node.tagName as keyof typeof headings];
    if (heading || node.tagName === 'p') {
      if (plainText(node.childNodes).trim()) {
        blocks.push(new Paragraph({ heading, children: hasClass(node, 'hero-name')
          ? node.childNodes.flatMap((child, index) => [
            ...(index ? [new TextRun({ text: ' · ' })] : []),
            ...inlineRuns([child], documentUrl),
          ])
          : inlineRuns(node.childNodes, documentUrl) }));
      }
    } else if (node.tagName === 'ol' || node.tagName === 'ul') {
      const items = node.childNodes.filter(isElement).filter(item => item.tagName === 'li');
      items.forEach((item, index) => {
        const numbered = node.tagName === 'ol';
        blocks.push(new Paragraph({
          bullet: numbered ? undefined : { level: 0 },
          indent: numbered ? { left: 360, hanging: 360 } : undefined,
          children: [
            ...(numbered ? [new TextRun(`${index + 1}. `)] : []),
            ...inlineRuns(item.childNodes, documentUrl),
          ],
        }));
      });
    } else if (node.tagName === 'table') {
      const caption = elements(node.childNodes, 'caption')[0];
      if (caption) {
        blocks.push(new Paragraph({ keepNext: true, children: inlineRuns(caption.childNodes, documentUrl, true) }));
      }
      const rows = elements(node.childNodes, 'tr').map(row => new TableRow({
        cantSplit: true,
        tableHeader: isElement(row.parentNode) && row.parentNode.tagName === 'thead',
        children: row.childNodes.filter(isElement).map(cell => new TableCell({
          children: [new Paragraph({ children: inlineRuns(cell.childNodes, documentUrl, cell.tagName === 'th') })],
        })),
      }));
      blocks.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows }));
    } else if (node.tagName === 'pre') {
      const lines = plainText(node.childNodes).trimEnd().split('\n');
      blocks.push(...lines.map(line => new Paragraph({
        spacing: { after: 0 },
        children: [new TextRun({ text: line, font: 'Courier New', size: 17 })],
      })));
    } else {
      blocks.push(...wordBlocks(node.childNodes, documentUrl));
    }
  }

  flush();
  return blocks;
}

export function createCombinedWord(html: string, lang: Language, title: string, documentUrl?: URL) {
  const sheets = elements(parseFragment(html).childNodes, 'section')
    .filter(section => hasClass(section, 'pdf-sheet'));
  if (!sheets.length) throw new Error('Combined document sections are missing');

  const font = lang === 'ko' ? 'Malgun Gothic' : 'Yu Gothic';
  const language = lang === 'ko' ? 'ko-KR' : 'ja-JP';
  const document = new Document({
    title,
    styles: {
      default: {
        document: {
          run: { font, size: 21, language: { value: language, eastAsia: language } },
          paragraph: { spacing: { after: 120, line: 300 } },
        },
      },
    },
    sections: sheets.map(sheet => ({
      properties: {
        page: {
          size: { width: 11906, height: 16838 },
          margin: { top: 1020, bottom: 1020, left: 1020, right: 1020 },
        },
      },
      children: wordBlocks(sheet.childNodes, documentUrl),
    })),
  });

  return Packer.toBuffer(document);
}

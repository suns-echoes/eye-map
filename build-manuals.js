#!/usr/bin/env node
'use strict';

/*
 * build-manuals.js — generate the HTML copies of the manuals from the Markdown
 * sources. Node built-ins only; run after editing MANUAL.*.md:
 *
 *   node build-manuals.js
 *
 * Handles the Markdown subset the manuals use: headings (with optional inline
 * <a id> anchors and GitHub-style auto-slug ids), paragraphs, bold/italic/code,
 * links (rewriting MANUAL.*.md → .html), tables, blockquotes, ordered and
 * unordered lists, and horizontal rules.
 */

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const FILES = [
  { md: 'MANUAL.en.md', html: 'MANUAL.en.html', lang: 'en', title: 'EyeMap — User Manual' },
  { md: 'MANUAL.pl.md', html: 'MANUAL.pl.html', lang: 'pl', title: 'EyeMap — Instrukcja obsługi' },
];

// GitHub-compatible heading slug (spaces → hyphens, no collapsing).
function slug(s) {
  return s
    .replace(/<[^>]+>/g, '')              // drop inline HTML (e.g. <a id>)
    .replace(/`/g, '')                    // drop code ticks
    .replace(/\*\*?([^*]+)\*\*?/g, '$1')  // drop bold/italic markers
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // link → its text
    .trim().toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s/g, '-');
}

function inline(s) {
  // links first so their URLs aren't touched by later rules
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, text, url) => {
    url = url.replace(/MANUAL\.(en|pl)\.md/g, 'MANUAL.$1.html');
    const external = /^(https?:)?\/\//.test(url) || /^MANUAL\./.test(url);
    const attr = external ? ' target="_blank" rel="noopener"' : '';
    return `<a href="${url}"${attr}>${text}</a>`;
  });
  s = s.replace(/`([^`]+)`/g, (m, c) => `<code>${c.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code>`);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return s;
}

function convert(md) {
  const lines = md.split(/\r?\n/);
  const out = [];
  let i = 0;
  const SPECIAL = /^(#{1,6}\s|>\s?|\||\s*[-*]\s+|\s*\d+\.\s+|---+\s*$)/;

  while (i < lines.length) {
    const line = lines[i];
    if (/^\s*$/.test(line)) { i++; continue; }

    if (/^---+\s*$/.test(line)) { out.push('<hr>'); i++; continue; }

    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) { const lvl = h[1].length; out.push(`<h${lvl} id="${slug(h[2])}">${inline(h[2])}</h${lvl}>`); i++; continue; }

    if (/^>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) { buf.push(lines[i].replace(/^>\s?/, '')); i++; }
      out.push('<blockquote>' + inline(buf.join(' ')) + '</blockquote>');
      continue;
    }

    if (/^\|/.test(line) && i + 1 < lines.length && /^\|[\s:|-]+\|?\s*$/.test(lines[i + 1])) {
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) { rows.push(lines[i]); i++; }
      const cells = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const head = cells(rows[0]);
      let t = '<table><thead><tr>' + head.map((c) => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>';
      for (let r = 2; r < rows.length; r++) t += '<tr>' + cells(rows[r]).map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>';
      out.push(t + '</tbody></table>');
      continue;
    }

    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*[-*]\s+/, '')); i++; }
      out.push('<ul>' + items.map((it) => `<li>${inline(it)}</li>`).join('') + '</ul>');
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*\d+\.\s+/, '')); i++; }
      out.push('<ol>' + items.map((it) => `<li>${inline(it)}</li>`).join('') + '</ol>');
      continue;
    }

    const buf = [];
    while (i < lines.length && !/^\s*$/.test(lines[i]) && !SPECIAL.test(lines[i])) { buf.push(lines[i]); i++; }
    out.push('<p>' + inline(buf.join(' ')) + '</p>');
  }
  return out.join('\n');
}

const CSS = `
  :root { color-scheme: light; }
  body { margin: 0; background: #fafafa; color: #1b1f24;
         font: 16px/1.6 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
  main { max-width: 820px; margin: 0 auto; padding: 28px 20px 64px; background: #fff;
         box-shadow: 0 0 0 1px #eee; }
  h1 { font-size: 30px; margin: 0 0 6px; }
  h2 { font-size: 23px; margin: 34px 0 10px; padding-top: 8px; border-top: 1px solid #eee; }
  h3 { font-size: 19px; margin: 22px 0 8px; }
  a { color: #1d6fd6; text-decoration: none; }
  a:hover { text-decoration: underline; }
  code { background: #f0f2f4; padding: 1px 5px; border-radius: 4px; font-size: 0.92em; }
  blockquote { margin: 12px 0; padding: 10px 14px; border-left: 4px solid #f0a020;
               background: #fff8ec; border-radius: 0 6px 6px 0; }
  table { border-collapse: collapse; width: 100%; margin: 12px 0; font-size: 0.95em; }
  th, td { border: 1px solid #dadce0; padding: 6px 10px; text-align: left; vertical-align: top; }
  th { background: #f4f6f8; }
  ul, ol { padding-left: 24px; }
  li { margin: 4px 0; }
  hr { border: none; border-top: 1px solid #e6e6e6; margin: 26px 0; }
  @media (max-width: 600px) { main { padding: 18px 14px 48px; } }
`;

for (const f of FILES) {
  const md = fs.readFileSync(path.join(ROOT, f.md), 'utf8');
  const html =
    `<!DOCTYPE html>\n<html lang="${f.lang}">\n<head>\n<meta charset="utf-8">\n` +
    `<meta name="viewport" content="width=device-width, initial-scale=1">\n` +
    `<title>${f.title}</title>\n<style>${CSS}</style>\n</head>\n<body>\n<main>\n` +
    convert(md) + `\n</main>\n</body>\n</html>\n`;
  fs.writeFileSync(path.join(ROOT, f.html), html);
  console.log('wrote', f.html, `(${html.length} bytes)`);
}

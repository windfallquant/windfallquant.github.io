// Builds every résumé version in content.mjs to resume/out/*.pdf (and .html),
// and copies the Data Analyst version to public/zachary_jones_resume.pdf for the site.
// Run:  node resume/build.mjs            (add "png" to also write preview images)
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { mkdirSync, writeFileSync, copyFileSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { versions, contact, education } from './content.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(here, 'out');
mkdirSync(outDir, { recursive: true });

// Format rules: US Letter, one page, single column, one standard font, 10.5pt body,
// 0.5in+ margins, standard section headings, no tables, images, icons or text boxes.
const css = `
  @page { size: Letter; margin: 0.5in 0.6in; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Calibri, Carlito, Arial, sans-serif; font-size: 10.5pt; line-height: 1.2; color: #000; font-variant-ligatures: none; font-feature-settings: 'liga' 0, 'clig' 0; hyphens: manual; }
  h1 { margin: 0; text-align: center; font-size: 20pt; letter-spacing: 0.03em; }
  .contact { text-align: center; margin: 2pt 0 0; font-size: 10pt; white-space: nowrap; }
  a { color: #000; text-decoration: none; }
  h2 { margin: 7pt 0 3.5pt; padding-bottom: 1pt; border-bottom: 0.75pt solid #000; font-size: 11pt; letter-spacing: 0.05em; text-transform: uppercase; }
  p { margin: 0; }
  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 14pt; }
  .row > :last-child { white-space: nowrap; flex: none; }
  .item { margin-top: 5pt; break-inside: avoid; }
  h2 + .item { margin-top: 0; }
  i { font-style: italic; }
  ul { margin: 1.5pt 0 0; padding-left: 14pt; }
  li { margin: 0 0 1.2pt; padding-left: 1pt; }
  .skills p { margin-bottom: 1.2pt; }
`;

const ul = (bullets) => `<ul>${bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`;

const sections = {
  experience: (v) =>
    `<h2>Professional Experience</h2>` +
    v.experience
      .map(
        (e) => `<div class="item">
      <div class="row"><b>${e.org}</b><span>${e.right}</span></div>
      <div class="row"><i>${e.role}</i><span>${e.dates}</span></div>
      ${ul(e.bullets)}</div>`,
      )
      .join(''),
  projects: (v) =>
    `<h2>Projects</h2>` +
    v.projects
      .map(
        (p) => `<div class="item">
      <div class="row"><span><b>${p.name}</b> | ${p.desc} | <i>${p.tech}</i></span><span>${p.dates}</span></div>
      ${ul(p.bullets)}</div>`,
      )
      .join(''),
  skills: (v) =>
    `<h2>Skills</h2><div class="skills">` + v.skills.map(([k, t]) => `<p><b>${k}:</b> ${t}</p>`).join('') + `</div>`,
  education: (v) => `<h2>Education</h2><div class="item">
      <div class="row"><b>${education.org}</b><span>${education.right}</span></div>
      <div class="row"><span>${education.degree}</span><span>${education.dates}</span></div>
      <p>${v.edu}</p></div>`,
};

const html = (v) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8" />
<title>Zachary Jones - Resume</title>
<style>${css}</style></head>
<body>
<h1>ZACHARY JONES</h1>
<p class="contact">${contact.join(' | ')}</p>
<h2>Summary</h2>
<p>${v.summary}</p>
${v.order.map((s) => sections[s](v)).join('\n')}
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 816, height: 1056 } });
const wantPng = process.argv.includes('png');
const usable = (11 - 1) * 96; // page height minus top and bottom margins, in CSS px

for (const v of versions) {
  const base = `Zachary_Jones_Resume_${v.id}`;
  const htmlPath = path.join(outDir, base + '.html');
  const pdfPath = path.join(outDir, base + '.pdf');
  writeFileSync(htmlPath, html(v));
  await page.goto(pathToFileURL(htmlPath).href);
  await page.emulateMedia({ media: 'print' });
  // measure at the printable width (8.5in - 1.2in side margins)
  await page.addStyleTag({ content: 'body{width:7.3in}' });
  const h = await page.evaluate(() => document.body.scrollHeight);
  await page.goto(pathToFileURL(htmlPath).href);
  await page.pdf({ path: pdfPath, format: 'Letter', preferCSSPageSize: true, printBackground: false });
  if (wantPng) {
    await page.emulateMedia({ media: 'screen' });
    await page.addStyleTag({ content: 'html{background:#fff}body{padding:0.5in 0.6in;width:8.5in;min-height:11in}' });
    await page.screenshot({ path: path.join(outDir, base + '.png'), fullPage: true });
  }
  const pages = (readFileSync(pdfPath, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  const fill = Math.round((h / usable) * 100);
  console.log(`${base}.pdf  ${pages} page${pages === 1 ? '' : 's'}, ${fill}% of the page used${pages > 1 || fill > 100 ? '  <-- TOO LONG' : ''}`);
}
await browser.close();

copyFileSync(path.join(outDir, 'Zachary_Jones_Resume_Data_Analyst.pdf'), path.join(here, '..', 'public', 'zachary_jones_resume.pdf'));
console.log('Copied the Data Analyst version to public/zachary_jones_resume.pdf');

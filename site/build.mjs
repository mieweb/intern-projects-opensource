import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import GithubSlugger from 'github-slugger'
import { Marked, Renderer } from 'marked'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const pages = {
  'instructions.md': 'index.html',
  'README.md': 'projects.html',
  'working-backwards.md': 'charter.html',
  'papers.md': 'papers.html',
  'propose.md': 'propose.html',
}
const source = name => readFileSync('../' + name, 'utf8')
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const install = (file, destination = file) => copyFileSync(file, 'dist/' + destination)

// Render the repository's Markdown, including relative links and GitHub-style slugs.
// The README can include automatically imported descriptions. Keep raw HTML inert.
class SiteRenderer extends Renderer {
  html({ text }) { return escape(text) }
  link(token) {
    const [file, hash] = token.href.split('#')
    const href = pages[file] ? pages[file] + (hash ? '#' + hash : '') : token.href
    if (!/^(https?:\/\/|mailto:|#)/i.test(href) && !pages[file]) return escape(token.text)
    return super.link({ ...token, href })
  }
  image({ href }) {
    if (href !== 'assets/bnx-refinery.png') return ''
    return '<img src="refinery.png" alt="Robotics and lab projects at The Refinery" loading="lazy">'
  }
  heading(token) {
    const tag = 'h' + token.depth
    return `<${tag} id="${token.id}">${this.parser.parseInline(token.tokens)}</${tag}>\n`
  }
  table(token) {
    return '<div class="table-wrap" role="region" aria-label="Scrollable table" tabindex="0">' +
      super.table(token) + '</div>'
  }
  list(token) {
    if (!token.items.every(item => item.task)) return super.list(token)
    return '<ul class="checks">' + token.items.map(item =>
      `<li><label><input type="checkbox"><span>${this.parser.parseInline(item.tokens[1].tokens)}</span></label></li>`
    ).join('') + '</ul>'
  }
}
const md = new Marked().setOptions({ renderer: new SiteRenderer() })
function read(name) {
  const slugger = new GithubSlugger()
  const tokens = md.lexer(source(name)).filter(t => !['space', 'def'].includes(t.type))
  for (const t of tokens) {
    if (t.type !== 'heading') continue
    t.name = (t.tokens[0].type === 'link' ? t.tokens[0].text : t.text).replaceAll('\\_', '_')
    t.id = slugger.slug(t.name)
  }
  return tokens
}
const render = tokens => md.parser(tokens)
function sections(tokens, depth) {
  const result = []
  for (const t of tokens) {
    if (t.type === 'heading' && t.depth === depth) result.push({ heading: t, body: [] })
    else if (result.length) result.at(-1).body.push(t)
  }
  return result
}

const icons = {
  mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
  book: '<path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
}
const icon = name => `<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">${icons[name]}</svg>`
const nav = [['index.html', 'Internship guide'], ['projects.html', 'Projects'], ['charter.html', 'Charter template']]
const github = 'https://github.com/mieweb/intern-projects-opensource'
const siteURL = 'https://mieweb.github.io/intern-projects-opensource/'
const siteName = 'MIE & BioNanomics Internships'
const preview = 'internships.jpg'
const previewAlt = 'A student looks through a microscope while two others work on a wheeled robot.'
const contact = source('instructions.md').match(/mailto:([^\s)]+)/)[1]
const guideTokens = read('instructions.md')
const proposalList = guideTokens.findIndex(t => t.type === 'list' && t.raw.includes('](propose.md)'))
if (proposalList < 1) throw new Error('Missing project proposal links in instructions.md')
const proposalLinks = render(guideTokens.slice(proposalList - 1, proposalList + 1))
function page(file, title, description, body) {
  const url = file === 'index.html' ? siteURL : siteURL + file
  const pageTitle = file === 'index.html' ? title : title + ' · ' + siteName
  const navigation = nav.map(([url, label]) =>
    `<a href="${url}"${file === url ? ' aria-current="page"' : ''}>${label}</a>`
  ).join('')
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(pageTitle)}</title>
<meta name="description" content="${escape(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${escape(siteName)}">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:image" content="${siteURL + preview}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${escape(previewAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escape(title)}">
<meta name="twitter:description" content="${escape(description)}">
<meta name="twitter:image" content="${siteURL + preview}">
<meta name="twitter:image:alt" content="${escape(previewAlt)}">
<meta name="theme-color" content="#ffffff">
<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
<link rel="icon" href="mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">
<script src="site.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="mast"><div class="wrap bar">
  <a class="brand" href="index.html"><img width="36" height="36" src="mark.svg" alt="">Internships</a>
  <nav aria-label="Main">${navigation}</nav>
  <a class="button contact" href="mailto:${contact}">${icon('mail')}Email Bridgette</a>
</div></header>
<main id="main">${body}</main>
<footer><div class="wrap"><strong>MIE &amp; BioNanomics</strong>
<a href="mailto:${contact}">${contact}</a><a href="${github}">View on GitHub</a></div></footer>
</body>
</html>`
}

function contents(groups) {
  return `<div class="guide-nav"><nav aria-label="On this page">
    <p class="eyebrow">On this page</p>
    ${groups.map(({ heading }) => {
      const step = heading.name.match(/^(\d+)\. (.*)$/)
      const label = step ? `<span>${step[1]}</span>${escape(step[2])}` : escape(heading.name)
      return `<a href="#${heading.id}">${label}</a>`
    }).join('')}
    </nav></div>`
}

function readingLayout(groups) {
  return `<div class="wrap layout">
    ${contents(groups)}
    <article class="prose guide">
      ${groups.map(({ heading, body }) => `<section>${render([heading, ...body])}</section>`).join('')}
    </article>
  </div>`
}

function guide() {
  const groups = sections(guideTokens, 2)
  const [, prompt, intro] = guideTokens
  const firstStep = groups.find(g => g.heading.name.startsWith('1. '))
  const heading = escape(prompt.tokens[0].text).replace('love to build?', '<em>love to build?</em>')
  return `<section class="hero wrap">
    <div class="invitation">
      <p class="eyebrow">MIE &amp; BioNanomics</p>
      <h1>${heading}</h1>
      <div class="intro">${render([intro])}</div>
    </div>
    <nav class="paths" aria-label="Explore projects by interest">
      <a href="projects.html#bionanomics">
        <strong>BioNanomics</strong>Biology, bioinformatics &amp; lab automation
        <img src="microscopy.webp" width="960" height="640" alt="">
      </a>
      <a href="projects.html#mie">
        <strong>MIE</strong>Software development &amp; medical informatics
        <img src="robotics.webp" width="960" height="640" alt="">
      </a>
    </nav>
    <div class="actions"><a class="button primary" href="#${firstStep.heading.id}">${icon('book')}How to apply</a>
    <a class="button" href="projects.html">${icon('grid')}All projects</a></div>
  </section>
  <aside class="wrap proposal-links">${proposalLinks}</aside>
  <div class="reading">${readingLayout(groups)}</div>`
}

// The catalog uses linked level-three headings for most repos, and level-four
// headings within subgroups for repos and proposals that don't have a repo yet.
function category({ heading, body }) {
  let html = '', count = 0, project = false
  for (const t of body) {
    if (t.type === 'heading' || t.type === 'hr') {
      if (project) html += '</article>'
      project = t.depth === 4 || t.tokens?.[0]?.type === 'link'
      if (project) {
        count++
        html += '<article class="project">'
      }
      if (t.type === 'hr') continue
    }
    if (project && t.type === 'paragraph' && t.tokens[0].type === 'strong') {
      const index = t.tokens.findIndex(x => x.type === 'br')
      if (index > 0) {
        html += `<div class="meta">${render([{...t, tokens: t.tokens.slice(0,index)}])}</div>`
        html += render([{...t, tokens: t.tokens.slice(index + 1)}])
        continue
      }
    }
    html += render([t])
  }
  if (project) html += '</article>'
  return { heading, count, html: `<section class="category">${render([heading])}${html}</section>` }
}

function catalog() {
  const groups = sections(read('README.md'), 2)
  const ideas = groups.find(g => g.heading.id === 'project-ideas')
  const mie = groups.find(g => g.heading.id === 'mie')
  const categories = groups.filter(g => g.body.some(t => t.type === 'heading')).map(category)
  const other = groups.filter(g => g !== ideas && g !== mie && !categories.some(c => c.heading === g.heading))
  const total = categories.reduce((n, c) => n + c.count, 0)
  const options = categories.map(c => `<option value="${c.heading.id}">${escape(c.heading.name)} (${c.count})</option>`).join('')
  return `<div class="wrap">
    <div class="page-intro" id="project-ideas"><p class="eyebrow">Project catalog</p><h1>Explore projects</h1>
      ${render([ideas.body[0]])}
      <p><a href="index.html#2-work-backwards-with-ai">Learn how to work backwards from your idea.</a></p>
      <aside class="proposal-links">${proposalLinks}</aside>
    </div>
    <div class="layout catalog">
      <aside><div class="filters">
        <div id="filters" class="interactive" hidden>
          <label for="search">Search projects</label>
          <div class="search">${icon('search')}<input type="search" id="search" placeholder="Try robotics or Python"></div>
          <label for="area">Filter by area</label>
          <select id="area"><option value="">All areas</option>${options}</select>
          <div class="results"><output for="search area">${total} projects</output><button id="clear" hidden>Clear filters</button></div>
        </div>
        <noscript>${render(ideas.body.filter(t => t.type === 'list'))}</noscript>
        <a class="contribute" href="#getting-started">Contributor guide</a>
      </div></aside>
      <div class="prose" id="catalog">
        <a class="back-to-filters" href="#filters" hidden>${icon('search')}Search projects</a>
        <p id="empty" hidden>No projects match. Try a different keyword or clear the filters.</p>
        <section class="mie-intro">${render([mie.heading, ...mie.body.filter(t => t.type !== 'hr')])}</section>
        ${categories.map(c => c.html).join('')}
        <div id="contributing">${other.map(g => `<section>${render([g.heading, ...g.body.filter(t => t.type !== 'hr')])}</section>`).join('')}</div>
      </div>
    </div></div>`
}

function charter() {
  const tokens = read('working-backwards.md')
  const divider = tokens.findIndex(t => t.type === 'hr')
  if (divider < 1) throw new Error('Missing divider above the blank charter')
  const template = tokens.slice(divider + 1)
  writeFileSync('dist/charter.md', template.map(t => t.raw.trimEnd()).join('\n\n') + '\n')
  return `<div class="wrap">
    <div class="page-intro"><p class="eyebrow">Working backwards</p><h1>Charter template</h1>
      ${render(tokens.slice(1,divider).filter(t => !t.text?.startsWith('[Back to')))}
      <div class="actions"><button class="button primary" id="copy" hidden>${icon('copy')}Copy template</button>
      <a class="button" href="charter.md" download="internship-charter.md">Download Markdown</a>
      <span role="status" id="copied"></span></div>
    </div>
    <div class="layout template">
      ${contents(sections(template, 2))}
      <article class="prose" id="template">${render([{...template[0],depth:2},...template.slice(1)])}</article>
    </div></div>`
}

function propose() {
  const tokens = read('propose.md')
  const [ai, ...guide] = sections(tokens, 2)
  const prompt = ai.body.find(t => t.type === 'code')
  if (ai.heading.id !== 'develop-your-idea-with-ai' || !prompt?.text.trim()) {
    throw new Error('Missing AI interview prompt in propose.md')
  }
  const index = ai.body.indexOf(prompt)
  return `<div class="wrap page-intro proposal-intro">
    <div>
      <p class="eyebrow">Community ideas</p>
      ${render(tokens.slice(0, tokens.indexOf(ai.heading)))}
    </div>
    <section class="prompt-panel">
      ${render([ai.heading, ...ai.body.slice(0, index)])}
      <div class="prompt-tools">
        <button class="button" id="copy" hidden>${icon('copy')}Copy AI prompt</button>
        <span role="status" id="copied"></span>
        <details>
          <summary>Read the prompt</summary>
          <pre id="ai-prompt">${escape(prompt.text)}</pre>
        </details>
      </div>
      ${render(ai.body.slice(index + 1))}
    </section>
  </div>
  ${readingLayout(guide)}`
}

function papers() {
  const tokens = read('papers.md')
  return `<article class="wrap prose papers"><div class="page-intro">
    <p class="eyebrow">Research resources</p><h1>Journals and conferences</h1>
    </div>${render(tokens.slice(1))}</article>`
}

rmSync('dist', { recursive: true, force: true })
mkdirSync('dist')
for (const file of ['style.css', 'site.js', 'mark.svg', 'apple-touch-icon.png',
  'microscopy.webp', 'robotics.webp', preview]) install(file)
install('../assets/bnx-refinery.png', 'refinery.png')
for (const [font, style] of [['dm-sans','normal'], ['newsreader','italic']]) {
  const dir = 'node_modules/@fontsource-variable/' + font
  install(`${dir}/files/${font}-latin-wght-${style}.woff2`, font + '.woff2')
  install(dir + '/LICENSE', font + '-license.txt')
}
for (const [file, build, title, description] of [
  ['index.html', guide, 'Internships at MIE and BioNanomics',
    'Build an open-source project with a mentor, publish what you learn, and show future employers what you can do.'],
  ['projects.html', catalog, 'Explore internship projects',
    'Browse open-source projects in biology, lab automation, robotics, software development, and medical informatics.'],
  ['charter.html', charter, 'Plan your internship project',
    'Start with the person you want to help. Copy the working backwards template into Google Docs or download it for your Git repository.'],
  ['papers.html', papers, 'Journals and conferences for student research',
    'Find a place to share your internship research as a paper, poster, or conference presentation.'],
  ['propose.html', propose, 'Propose an intern project',
    'Share a project idea with BioNanomics or MIE, follow its public review, and see how accepted ideas reach the catalog.'],
]) writeFileSync('dist/' + file, page(file, title, description, build()))

// Check links in the generated HTML before uploading the Pages artifact.
const assets = new Set(readdirSync('dist'))
const html = Object.fromEntries(Object.values(pages).map(file =>
  [file, readFileSync('dist/' + file, 'utf8')]))
const form = 'project-proposal.yml'
const ticketURL = `${github}/issues/new?template=${form}`
if (!readdirSync('../.github/ISSUE_TEMPLATE').includes(form)) throw new Error('Missing issue form: ' + form)
for (const file of ['index.html', 'projects.html', 'propose.html']) {
  if (!html[file].includes(`href="${ticketURL}"`)) throw new Error('Missing project ticket link in ' + file)
}
for (const [file, markup] of Object.entries(html)) {
  const ids = [...markup.matchAll(/\bid="([^"]+)"/g)].map(m => m[1])
  if (new Set(ids).size !== ids.length) throw new Error('Duplicate ID in ' + file)
  for (const [, url] of markup.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:)/.test(url)) continue
    const [path, fragment] = url.split('#')
    const target = path || file
    if (!assets.has(target) || (fragment && !html[target]?.includes(`id="${fragment}"`))) {
      throw new Error(`Broken link in ${file}: ${url}`)
    }
  }
}

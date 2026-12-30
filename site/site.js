const $ = selector => document.querySelector(selector)
const $$ = selector => [...document.querySelectorAll(selector)]

function trackSections() {
  const links = $$('.guide-nav a')
  const sections = links.map(link => document.getElementById(link.hash.slice(1)))
  const update = () => {
    const top = $('.mast').getBoundingClientRect().bottom + 60
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
    const current = atEnd ? sections.length - 1 :
      sections.findLastIndex(section => section.getBoundingClientRect().top <= top)
    links.forEach((link, i) => {
      if (i === Math.max(0, current)) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    })
  }
  update()
  window.addEventListener('scroll', update, { passive: true })
}

function filterProjects() {
  const field = $('#search'), area = $('#area')
  const groups = $$('.category').map(section => {
    const title = section.querySelector('h2')
    const projects = [...section.querySelectorAll('.project')].map(el => ({
      el, text: (title.textContent + ' ' + el.textContent).toLowerCase(),
    }))
    return { section, id: title.id, projects }
  })
  const update = () => {
    const words = field.value.trim().toLowerCase().split(/\s+/)
    let total = 0
    for (const {section, id, projects} of groups) {
      let matches = 0
      for (const {el, text} of projects) {
        el.hidden = (area.value && area.value !== id) || !words.every(word => text.includes(word))
        if (!el.hidden) matches++
      }
      // Keep related introductions with their categories when browsing.
      for (const item of section.children) {
        if (!item.matches('h2, .project')) item.hidden = !!words[0]
      }
      section.hidden = !matches
      total += matches
    }
    $('output').textContent = total + (total === 1 ? ' project' : ' projects')
    $('#empty').hidden = total > 0
    $('#clear').hidden = !field.value && !area.value
  }
  const clear = () => {
    area.value = field.value = ''
    update()
  }
  const browse = () => {
    update()
    if (window.scrollY > $('.catalog').offsetTop) $('.catalog').scrollIntoView()
  }
  field.addEventListener('input', browse)
  area.addEventListener('change', browse)
  $('#clear').addEventListener('click', () => { clear(); field.focus(); browse() })
  window.addEventListener('hashchange', () => {
    const target = document.getElementById(location.hash.slice(1))
    if (target?.closest('.category')) {
      clear()
      target.scrollIntoView()
    }
  })
  $('.interactive').hidden = false
  new IntersectionObserver(([entry]) => {
    $('.back-to-filters').hidden = entry.boundingClientRect.bottom > 0
  }).observe($('#filters'))
  update()
}

function enableCopy() {
  const button = $('#copy')
  const template = $('#template')
  const status = $('#copied')
  button.hidden = false
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.write([new ClipboardItem({
        'text/html': new Blob([template.innerHTML], { type: 'text/html' }),
        'text/plain': new Blob([template.innerText], { type: 'text/plain' }),
      })])
      status.textContent = 'Copied. Paste into your Google Doc.'
    } catch {
      const range = document.createRange()
      range.selectNodeContents(template)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      status.textContent = 'Template selected. Use Copy on your device, then paste into your Google Doc.'
    }
  })
}

if ($('.guide-nav')) trackSections()
if ($('#catalog')) filterProjects()
if ($('#copy')) enableCopy()

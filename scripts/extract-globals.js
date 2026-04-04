JSON.stringify({
  fonts: [...new Set([...document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,a,span,button,li,code,pre,label,input,div')].slice(0,200).map(el => {
    const cs = getComputedStyle(el);
    return JSON.stringify({family: cs.fontFamily, weight: cs.fontWeight, size: cs.fontSize, lineHeight: cs.lineHeight});
  }))],
  fontLinks: [...document.querySelectorAll('link[rel="stylesheet"], link[rel="preconnect"], link[rel="preload"]')].map(l => ({href: l.href, rel: l.rel})),
  bodyBg: getComputedStyle(document.body).backgroundColor,
  bodyColor: getComputedStyle(document.body).color,
  title: document.title,
  favicons: [...document.querySelectorAll('link[rel*="icon"]')].map(l => ({ href: l.href, sizes: l.sizes?.toString() })),
  pageHeight: document.documentElement.scrollHeight,
  viewportWidth: window.innerWidth,
  viewportHeight: window.innerHeight,
  images: [...document.querySelectorAll('img')].map(img => ({src: img.src, alt: img.alt, w: img.naturalWidth, h: img.naturalHeight})),
  svgCount: document.querySelectorAll('svg').length,
  videos: [...document.querySelectorAll('video')].map(v => ({src: v.src || v.querySelector('source')?.src})),
  bgImages: [...document.querySelectorAll('*')].filter(el => { const bg = getComputedStyle(el).backgroundImage; return bg && bg !== 'none'; }).map(el => ({bg: getComputedStyle(el).backgroundImage, tag: el.tagName})),
}, null, 2);

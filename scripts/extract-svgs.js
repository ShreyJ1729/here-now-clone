(function() {
  const svgs = [...document.querySelectorAll('svg')];
  return JSON.stringify(svgs.map((svg, i) => ({
    index: i,
    viewBox: svg.getAttribute('viewBox'),
    width: svg.getAttribute('width'),
    height: svg.getAttribute('height'),
    classes: svg.className?.baseVal || svg.className?.toString?.(),
    parentClasses: svg.parentElement?.className?.toString?.()?.slice(0, 100),
    parentText: svg.parentElement?.textContent?.trim()?.slice(0, 50),
    outerHTML: svg.outerHTML,
  })), null, 2);
})();

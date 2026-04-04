(function() {
  function getStyles(el) {
    const cs = getComputedStyle(el);
    const props = ['fontSize','fontWeight','fontFamily','lineHeight','letterSpacing','color','textTransform','textDecoration','backgroundColor','background','padding','paddingTop','paddingRight','paddingBottom','paddingLeft','margin','marginTop','marginRight','marginBottom','marginLeft','width','height','maxWidth','minWidth','display','flexDirection','justifyContent','alignItems','gap','gridTemplateColumns','borderRadius','border','borderTop','borderBottom','boxShadow','overflow','position','top','right','bottom','left','zIndex','opacity','transform','transition','cursor','whiteSpace'];
    const styles = {};
    props.forEach(p => { const v = cs[p]; if (v && v !== 'none' && v !== 'normal' && v !== 'auto' && v !== '0px' && v !== 'rgba(0, 0, 0, 0)' && v !== 'rgb(0, 0, 0)') styles[p] = v; });
    return styles;
  }
  function walk(el, depth) {
    if (depth > 5 || !el) return null;
    const children = [...el.children];
    const text = el.childNodes.length === 1 && el.childNodes[0].nodeType === 3 ? el.textContent.trim().slice(0, 500) : null;
    const result = {
      tag: el.tagName.toLowerCase(),
      id: el.id || undefined,
      classes: el.className?.toString?.()?.trim() || undefined,
      text: text || undefined,
      href: el.tagName === 'A' ? el.href : undefined,
      src: el.tagName === 'IMG' ? el.src : undefined,
      alt: el.tagName === 'IMG' ? el.alt : undefined,
      styles: getStyles(el),
      children: children.length > 0 ? children.slice(0, 30).map(c => walk(c, depth + 1)).filter(Boolean) : undefined
    };
    return result;
  }
  
  // Get the main content area
  const main = document.querySelector('main') || document.body;
  return JSON.stringify(walk(main, 0), null, 2);
})();

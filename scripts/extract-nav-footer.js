(function() {
  function getStyles(el) {
    const cs = getComputedStyle(el);
    const props = ['fontSize','fontWeight','fontFamily','lineHeight','letterSpacing','color','textTransform','backgroundColor','background','padding','paddingTop','paddingRight','paddingBottom','paddingLeft','margin','width','height','maxWidth','display','flexDirection','justifyContent','alignItems','gap','borderRadius','border','boxShadow','position','top','right','bottom','left','zIndex'];
    const styles = {};
    props.forEach(p => { const v = cs[p]; if (v && v !== 'none' && v !== 'normal' && v !== 'auto' && v !== '0px' && v !== 'rgba(0, 0, 0, 0)') styles[p] = v; });
    return styles;
  }
  
  const nav = document.querySelector('nav') || document.querySelector('header');
  const footer = document.querySelector('footer');
  
  function extractElement(el) {
    if (!el) return null;
    return {
      tag: el.tagName.toLowerCase(),
      classes: el.className?.toString?.(),
      outerHTML: el.outerHTML.slice(0, 3000),
      styles: getStyles(el),
      links: [...el.querySelectorAll('a')].map(a => ({text: a.textContent.trim(), href: a.href, styles: getStyles(a)})),
      buttons: [...el.querySelectorAll('button')].map(b => ({text: b.textContent.trim(), styles: getStyles(b)})),
    };
  }
  
  return JSON.stringify({nav: extractElement(nav), footer: extractElement(footer)}, null, 2);
})();

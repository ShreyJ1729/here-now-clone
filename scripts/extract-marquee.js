(function() {
  // Look for the scrolling text at the bottom of the page
  // It appears to be a horizontally scrolling list of words
  const footer = document.querySelector('footer');
  const allDivs = document.querySelectorAll('div');
  let marqueeContainer = null;
  
  for (const div of allDivs) {
    const cs = getComputedStyle(div);
    if (cs.overflow === 'hidden' || cs.overflowX === 'hidden') {
      const text = div.textContent.trim();
      if (text.includes('portfolios') || text.includes('prototypes') || text.includes('dashboards')) {
        marqueeContainer = div;
        break;
      }
    }
  }
  
  if (!marqueeContainer) {
    // try looking near the bottom
    const bodyChildren = document.body.children;
    for (let i = bodyChildren.length - 1; i >= 0; i--) {
      const text = bodyChildren[i].textContent;
      if (text && text.includes('portfolios')) {
        marqueeContainer = bodyChildren[i];
        break;
      }
    }
  }
  
  return JSON.stringify({
    found: !!marqueeContainer,
    outerHTML: marqueeContainer?.outerHTML?.slice(0, 5000),
    parentClasses: marqueeContainer?.className?.toString(),
    styles: marqueeContainer ? {
      overflow: getComputedStyle(marqueeContainer).overflow,
      position: getComputedStyle(marqueeContainer).position,
      width: getComputedStyle(marqueeContainer).width,
      height: getComputedStyle(marqueeContainer).height,
    } : null,
    textContent: marqueeContainer?.textContent?.trim()?.slice(0, 500),
  }, null, 2);
})();

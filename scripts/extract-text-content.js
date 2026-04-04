(function() {
  const main = document.querySelector('main');
  const allText = [];
  
  // Get all text nodes with their context
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, null, false);
  let node;
  while (node = walker.nextNode()) {
    const text = node.textContent.trim();
    if (text) {
      const parent = node.parentElement;
      allText.push({
        text: text,
        tag: parent.tagName.toLowerCase(),
        classes: parent.className?.toString?.()?.slice(0, 100),
        parentTag: parent.parentElement?.tagName?.toLowerCase(),
      });
    }
  }
  
  // Get FAQ items specifically
  const faqItems = [];
  const headings = main.querySelectorAll('h2, h3, h4');
  headings.forEach(h => {
    const answer = h.nextElementSibling;
    faqItems.push({
      question: h.textContent.trim(),
      answer: answer ? answer.textContent.trim() : '',
      questionTag: h.tagName.toLowerCase(),
    });
  });
  
  // Get the marquee/scrolling text at bottom
  const marqueeEl = document.querySelector('[class*="marquee"], [class*="scroll"], [class*="ticker"]');
  
  return JSON.stringify({allText, faqItems, marqueeOuterHTML: marqueeEl?.outerHTML?.slice(0, 1000)}, null, 2);
})();

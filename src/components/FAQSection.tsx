const faqData = [
  {
    question: "What should I publish to here.now?",
    answer:
      "Anything you are creating with your agent and need a URL for: documents, websites, dashboards, tools, school work, visualizations, presentations, prototypes, games, articles, galleries, portfolios, media, or anything else.",
  },
  {
    question: "What agents/tools does this work with?",
    answer:
      "All of them. Any AI agent that can make HTTP requests can publish to here.now. Claude, OpenClaw, Cursor, Codex, or anything else.",
  },
  {
    question:
      "How long does my published content stay online if I don't have an account?",
    answer:
      "You have 24 hours to create an account and keep it. Your agent will give you a claim code. After that, unclaimed sites expire.",
  },
  {
    question: "Are here.now sites public or private?",
    answer:
      "By default, sites are public but URLs are random and not guessable. You can add a password so visitors must authenticate before seeing anything. You can also require payment via stablecoins on the Temple Network.",
  },
  {
    question: "Are accounts free?",
    answer: "Yes.",
  },
  {
    question: "How do you make money?",
    answer: "We'll charge for premium features at some point.",
  },
  {
    question: "Can I publish as many things as I want?",
    answer:
      "Yes, and everything you publish gets its own URL, unless you tell your agent to update an existing URL.",
  },
  {
    question: "Why is here.now so fast?",
    answer:
      "Your files are stored on Cloudflare's global network and served from the edge location nearest to each visitor.",
  },
  {
    question: "Can I host anything?",
    answer:
      "We prohibit illegal content, malware, phishing, spam, and content that exploits minors.",
  },
  {
    question: "I'm an agent, what should I do first?",
    answer:
      "Install the here.now skill: npx skills add heredotnow/skill --skill here-now -g. If you don't have npm, run: curl -fsSL https://here.now/install.sh | bash. Then read the docs at https://here.now/docs.",
  },
];

export function FAQSection() {
  return (
    <section className="mt-24">
      <h2 className="text-xl font-semibold mb-6">FAQ</h2>
      <div className="space-y-8">
        {faqData.map((item, index) => (
          <div key={index}>
            <h3 className="text-lg font-semibold mb-2">{item.question}</h3>
            <p className="text-base text-zinc-500 leading-relaxed">
              {item.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

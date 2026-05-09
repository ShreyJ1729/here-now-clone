export function Footer() {
  return (
    <footer className="w-full max-w-[780px] mx-auto px-6 py-6 flex items-center justify-between">
      <p className="text-sm text-zinc-400">&copy; 2026 here.now</p>
      <div className="flex items-center gap-6">
        <a href="/docs" className="text-sm text-zinc-400 hover:text-zinc-900">
          Docs
        </a>
        <a href="/terms" className="text-sm text-zinc-400 hover:text-zinc-900">
          Terms
        </a>
        <a
          href="/privacy"
          className="text-sm text-zinc-400 hover:text-zinc-900"
        >
          Privacy
        </a>
        <a
          href="/status"
          className="text-sm text-zinc-400 hover:text-zinc-900"
        >
          Status
        </a>
        <a
          href="https://x.com/here_now"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-400 hover:text-zinc-900"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-4 h-4"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>
        <a
          href="mailto:hello@here.now"
          className="text-zinc-400 hover:text-zinc-900"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
        </a>
      </div>
    </footer>
  );
}

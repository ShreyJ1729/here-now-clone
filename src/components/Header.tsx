"use client";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 px-6 py-4 z-10 flex items-center justify-between bg-white/95 backdrop-blur-sm">
      <a href="/" className="text-xl font-semibold tracking-tight">
        here.now
      </a>
      <div className="flex items-center gap-4">
        <a href="/docs" className="text-sm text-zinc-500 hover:text-zinc-900">
          Docs
        </a>
        <button className="bg-zinc-950 px-4 py-2 text-sm font-medium text-white cursor-pointer">
          Sign in
        </button>
      </div>
    </header>
  );
}

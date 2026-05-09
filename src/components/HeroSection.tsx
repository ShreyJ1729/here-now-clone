"use client";

import Image from "next/image";

export function HeroSection() {
  return (
    <section>
      <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">
        Free, instant web hosting for agents
      </h1>

      <div className="mt-12 space-y-4">
        <div className="flex items-center gap-4">
          <span className="flex items-center justify-center w-7 h-7 bg-zinc-950 text-white text-xs font-medium rounded">
            1
          </span>
          <p className="text-xl text-zinc-500">
            Just tell your agent to publish to www.here.now
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center justify-center w-7 h-7 bg-zinc-950 text-white text-xs font-medium rounded">
            2
          </span>
          <p className="text-xl text-zinc-500">
            It&apos;s online at{" "}
            <span className="font-[family-name:var(--font-geist-mono)] font-medium text-zinc-950">
              url.here.now
            </span>
            , no account needed
          </p>
        </div>
      </div>

      <div className="mt-20 flex flex-col sm:flex-row gap-12">
        <div>
          <p className="text-xs font-semibold tracking-wider uppercase mb-3">
            TRY IT NOW
          </p>
          <button className="flex items-center gap-3 bg-zinc-800 text-zinc-400 px-5 py-3 text-sm font-medium cursor-pointer">
            Copy setup instructions for my agent
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="5.5" y="5.5" width="9" height="9" rx="1" />
              <path d="M10.5 5.5V2.5a1 1 0 0 0-1-1h-7a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h3" />
            </svg>
          </button>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-wider uppercase mb-3">
            WORKS WITH EVERY AGENT
          </p>
          <div className="flex items-center gap-6">
            <Image
              src="/agenticons/agenticon-openclaw.svg"
              alt="openclaw"
              width={40}
              height={29}
            />
            <Image
              src="/agenticons/agenticon-claudecode.svg"
              alt="claudecode"
              width={36}
              height={37}
            />
            <Image
              src="/agenticons/agenticon-codex.svg"
              alt="codex"
              width={36}
              height={36}
            />
            <Image
              src="/agenticons/agenticon-cursor.svg"
              alt="cursor"
              width={30}
              height={34}
            />
            <Image
              src="/agenticons/agenticon-opencode.svg"
              alt="opencode"
              width={29}
              height={34}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

import type { ReactNode } from "react";

import type { ProjectVisualKind } from "@/data/site";

/* Hand-drawn (in code) illustrations for each project. They stand in for
   screenshots — swap one for a real <img> whenever you have a screenshot. */

function Frame({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="flex aspect-[16/10] w-full flex-col overflow-hidden rounded-xl border border-border bg-secondary"
    >
      <div className="flex items-center gap-1.5 border-b border-border bg-card px-3 py-2" aria-hidden="true">
        <span className="size-2 rounded-full border border-foreground/30" />
        <span className="size-2 rounded-full border border-foreground/30" />
        <span className="size-2 rounded-full border border-foreground/30" />
        <span className="ml-2 truncate font-mono text-[0.65rem] text-muted-foreground">{title}</span>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center p-4" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}

function SnakeVisual() {
  // Cells of the snake, head first, on a 16 × 8 grid.
  const body: [number, number][] = [
    [10, 3], [9, 3], [8, 3], [7, 3], [7, 4], [7, 5], [6, 5], [5, 5], [4, 5],
  ];
  const size = 20;
  return (
    <Frame label="Illustration of a console snake game where each segment of the snake is a linked-list node" title="snake.exe — console">
      <svg viewBox="0 0 320 170" className="h-full w-full">
        {Array.from({ length: 16 * 8 }, (_, i) => (
          <circle key={i} cx={(i % 16) * size + 10} cy={Math.floor(i / 16) * size + 10} r="1" fill="var(--border)" />
        ))}
        {body.map(([x, y], i) => (
          <rect
            key={`${x}-${y}`}
            x={x * size + 2}
            y={y * size + 2}
            width={size - 4}
            height={size - 4}
            rx="4"
            fill={i === 0 ? "var(--foreground)" : "var(--card)"}
            stroke="var(--foreground)"
            strokeWidth="1.25"
          />
        ))}
        <circle cx={13 * size + 10} cy={3 * size + 10} r="5" fill="var(--brand)" />
        <text x="4" y="164" fontFamily="var(--font-mono)" fontSize="9" fill="var(--muted-foreground)">
          head → node → node → … → NULL
        </text>
      </svg>
    </Frame>
  );
}

function Board({ cells }: { cells: string[] }) {
  return (
    <div className="grid grid-cols-3 font-mono text-lg leading-none sm:text-xl">
      {cells.map((cell, i) => (
        <span
          key={i}
          className={`flex size-9 items-center justify-center border-border sm:size-10 ${i % 3 !== 2 ? "border-r" : ""} ${i < 6 ? "border-b" : ""} ${cell === "X" ? "font-medium text-brand" : "text-foreground"}`}
        >
          {cell}
        </span>
      ))}
    </div>
  );
}

function PyTttVisual() {
  return (
    <Frame label="Illustration of a Tic-Tac-Toe board printed in a terminal with coloured X and O marks" title="terminal — python">
      <div className="flex flex-col items-center gap-3">
        <Board cells={["X", "O", "X", "", "X", "O", "O", "", ""]} />
        <p className="font-mono text-[0.65rem] text-muted-foreground">
          Player <span className="text-brand">X</span> to move <span className="animate-pulse motion-reduce:animate-none">▍</span>
        </p>
      </div>
    </Frame>
  );
}

function CTttVisual() {
  return (
    <Frame label="Illustrative C code snippet showing conditional logic for placing a mark on a Tic-Tac-Toe board" title="tictactoe.c — illustrative">
      <pre className="overflow-hidden font-mono text-[0.62rem] leading-relaxed text-foreground/85 sm:text-[0.7rem]">
        <span className="text-muted-foreground">{"// place a mark if the cell is free\n"}</span>
        <span className="text-brand">if</span>
        {" (board[r][c] == ' ') {\n    board[r][c] = player;\n} "}
        <span className="text-brand">else</span>
        {" {\n    printf(\"Cell taken.\\n\");\n}"}
      </pre>
    </Frame>
  );
}

function FlowPill({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return (
    <span
      className={`rounded-md border px-2 py-1 font-mono text-[0.6rem] sm:text-[0.65rem] ${accent ? "border-brand bg-brand text-brand-foreground" : "border-foreground/25 bg-card text-foreground"}`}
    >
      {children}
    </span>
  );
}

function DiscordVisual() {
  return (
    <Frame label="Illustration of a chat message passing from Discord through Python and OpenRouter to a language model" title="bot prototype — experimental">
      <div className="flex w-full max-w-[17rem] flex-col gap-3">
        <div className="max-w-[80%] self-start rounded-xl rounded-bl-sm border border-border bg-card px-3 py-2 text-[0.7rem]">
          @bot what is a linked list?
        </div>
        <div className="max-w-[80%] self-end rounded-xl rounded-br-sm bg-foreground px-3 py-2 text-[0.7rem] text-background">
          <span className="inline-flex gap-1">
            <span className="size-1 rounded-full bg-background/70" />
            <span className="size-1 rounded-full bg-background/70" />
            <span className="size-1 rounded-full bg-background/70" />
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-1.5 text-muted-foreground">
          <FlowPill>Discord</FlowPill>→<FlowPill>Python</FlowPill>→<FlowPill>OpenRouter</FlowPill>→<FlowPill accent>Haiku</FlowPill>
        </div>
      </div>
    </Frame>
  );
}

function TraceVisual() {
  return (
    <Frame label="Diagram of the TRACE setup explored: a Python command-line tool, SQLite storage and OpenCode integration" title="trace — local setup (project by PruvCode)">
      <div className="flex flex-col items-center gap-2 text-muted-foreground">
        <FlowPill>Python CLI</FlowPill>
        <span className="text-xs leading-none">↓</span>
        <div className="rounded-lg border border-dashed border-foreground/30 px-4 py-2 text-center">
          <p className="font-mono text-[0.6rem] uppercase tracking-widest">agent memory</p>
          <div className="mt-1.5 flex items-center gap-1.5">
            <FlowPill accent>SQLite</FlowPill>
            <FlowPill>Git</FlowPill>
          </div>
        </div>
        <span className="text-xs leading-none">↓</span>
        <FlowPill>OpenCode</FlowPill>
      </div>
    </Frame>
  );
}

export function ProjectVisual({ kind }: { kind: ProjectVisualKind }) {
  switch (kind) {
    case "snake":
      return <SnakeVisual />;
    case "py-ttt":
      return <PyTttVisual />;
    case "c-ttt":
      return <CTttVisual />;
    case "discord":
      return <DiscordVisual />;
    case "trace":
      return <TraceVisual />;
  }
}

"use client";

import { useState } from "react";

type Labels = { copy: string; copied: string; draft: string };

/** Bloque de código con nombre de archivo, números de línea y botón de copiar. */
export default function CodeBlock({
  title,
  file,
  lang,
  code,
  draft,
  labels,
}: {
  title: string;
  file: string;
  lang: string;
  code: string;
  draft?: boolean;
  labels: Labels;
}) {
  const [copied, setCopied] = useState(false);
  const lines = code.replace(/\n$/, "").split("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* el portapapeles puede no estar disponible */
    }
  };

  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-[#0F0D0B]">
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="truncate font-mono text-xs text-text">{file}</span>
          <span className="font-mono text-[10px] text-muted uppercase">{lang}</span>
          {draft && (
            <span className="rounded border border-accent-3d px-1.5 py-0.5 font-mono text-[10px] text-accent-3d">{labels.draft}</span>
          )}
        </div>
        <button onClick={copy} className="rounded border border-line px-2 py-1 font-mono text-[11px] text-muted hover:border-accent hover:text-accent">
          {copied ? labels.copied : labels.copy}
        </button>
      </figcaption>
      <p className="px-4 pt-3 text-sm text-muted">{title}</p>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6">
        <code>
          {lines.map((line, i) => (
            <span key={i} className="block">
              <span className="mr-4 inline-block w-6 text-right text-line select-none">{i + 1}</span>
              <span className={line.trim().startsWith("//") ? "text-muted/70" : "text-text"}>{line || " "}</span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}

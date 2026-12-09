"use client";
import { useState } from "react";

function Custom({ name }: { name: "rag" | "rest" }) {
  const common = { fill: "none", stroke: "#b8f36b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full" {...common} aria-hidden>
      {name === "rag" ? (
        <>
          {/* document + magnifier + spark = retrieval-augmented generation */}
          <path d="M12 6h14l8 8v8" />
          <path d="M26 6v8h8" />
          <path d="M12 6v32h10" />
          <path d="M18 22h8M18 28h4" />
          <circle cx="33" cy="33" r="7" />
          <path d="M38 38l6 6" />
          <path d="M33 29v8M29 33h8" strokeWidth={1.5} />
        </>
      ) : (
        <>
          <rect x="6" y="10" width="36" height="28" rx="6" />
          <path d="M14 20h20M30 16l4 4-4 4" />
          <path d="M34 30H14M18 26l-4 4 4 4" />
        </>
      )}
    </svg>
  );
}

export default function TechIcon({ name, icon, color }: { name: string; icon?: string; color?: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="h-8 w-8 transition duration-300 group-hover:scale-110">
      {icon === "rag" || icon === "rest" ? (
        <Custom name={icon} />
      ) : icon && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://cdn.simpleicons.org/${icon}${color ? `/${color}` : ""}`}
          alt={`${name} logo`}
          width={32}
          height={32}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      ) : (
        <span className="grid h-full w-full place-items-center rounded-md border border-line font-mono text-[11px] text-accent">
          {name.slice(0, 2)}
        </span>
      )}
    </div>
  );
}

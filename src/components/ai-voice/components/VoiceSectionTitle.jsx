import React from "react";

// Splits a plain-text title into a light first part and a bold accent second part.
const splitTitle = (text) => {
  const words = String(text).trim().split(/\s+/);
  const k = Math.ceil(words.length / 2);
  return [words.slice(0, k).join(" "), words.slice(k).join(" ")];
};

const VoiceSectionTitle = ({ eyebrow, children, light, bold, subtitle }) => {
  let first = light;
  let second = bold;

  if (first === undefined && typeof children === "string") {
    [first, second] = splitTitle(children);
  }

  return (
    <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
      {eyebrow && (
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/[0.07] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-brand">
          <span className="h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_10px_rgba(0,235,158,0.9)]" />
          {eyebrow}
        </span>
      )}

      {first !== undefined ? (
        <h2 className="text-balance font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-[46px]">
          <span>{first}</span>
          {second && (
            <>
              {" "}
              <strong className="text-brand-gradient font-extrabold">
                {second}
              </strong>
            </>
          )}
        </h2>
      ) : (
        <h2 className="text-balance font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-[46px]">
          {children}
        </h2>
      )}

      {subtitle && (
        <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-zinc-400 sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default VoiceSectionTitle;

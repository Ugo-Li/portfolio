const tones = {
  neutral: "bg-white text-ink border-line",
  violet: "bg-lilac text-night border-transparent",
  dark: "bg-night-2 text-paper/90 border-white/10",
};

export default function Tag({ children, tone = "neutral" }) {
  return (
    <span className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[0.72rem] ${tones[tone]}`}>
      {children}
    </span>
  );
}
import Image from "next/image";

export function Wordmark({ inverse = false, compact = false }: { inverse?: boolean; compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Image src="/stack.svg" width={38} height={38} alt="" unoptimized />
      {!compact && <span className={"text-[21px] leading-none font-bold tracking-[-0.045em] " + (inverse ? "text-white" : "text-foreground")}>
        Backend<span className={inverse ? "text-teal-200" : "text-primary"}>Stack</span>
      </span>}
    </span>
  );
}

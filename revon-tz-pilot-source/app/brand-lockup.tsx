import Image from "next/image";

type BrandLockupProps = {
  className?: string;
  preload?: boolean;
};

export default function BrandLockup({ className = "", preload = false }: BrandLockupProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src="/assets/revon-mark-gold.png"
        alt=""
        width={366}
        height={380}
        preload={preload}
        aria-hidden="true"
        className="h-9 w-9 object-contain sm:h-10 sm:w-10"
      />
      <span className="leading-none" aria-hidden="true">
        <span className="block text-[15px] font-extrabold tracking-[0.2em] text-[#e0a83a] sm:text-[18px]">
          REVON
        </span>
        <span className="mt-1 block text-[9px] font-semibold tracking-[0.42em] text-white sm:text-[10px]">
          GLOBAL
        </span>
      </span>
      <span className="sr-only">Revon Global</span>
    </span>
  );
}

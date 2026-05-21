import Image from "next/image";

interface NavbarLogoProps {
  light?: boolean;
}

export function NavbarLogo({ light = false }: NavbarLogoProps) {
  return (
    <a href="/" className="flex items-center">
      <div
        className="transition-all duration-300 rounded-sm overflow-hidden  py-1"
      >
        <Image
          src="/jplc_logo.png"
          alt="JPLC Holdings"
          width={180}
          height={72}
          className={`w-auto object-contain transition-all duration-300 ${
            light ? "h-16" : "h-14"
          }`}
          priority
        />
      </div>
    </a>
  );
}

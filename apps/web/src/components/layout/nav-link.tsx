interface NavLinkProps {
  href: string;
  label: string;
  light?: boolean;
  onClick?: () => void;
}

export function NavLink({ href, label, light = false, onClick }: NavLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`relative group text-[13px] font-medium tracking-[0.12em] uppercase transition-colors ${
        light
          ? "text-[#F5E6D3] hover:text-[#F8921D]"
          : "text-[#F5E6D3] hover:text-[#F8921D]"
      }`}
    >
      {label}
      <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#F8921D] group-hover:w-full transition-all duration-300" />
    </a>
  );
}

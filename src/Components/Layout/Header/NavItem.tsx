interface NavItemProps {
  label: string;
  href: string;
}

function NavItem({ label, href }: NavItemProps) {
  return (
    <a
      href={href}
      className="text-gray-600 transition-colors hover:text-blue-600"
    >
      {label}
    </a>
  );
}

export default NavItem;
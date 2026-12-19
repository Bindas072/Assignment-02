
import NavItem from "./NavItem";
import navLinks from "../../../assets/NavLink";

function Navigation() {
    
  return (
    <nav className="hidden items-center gap-6 md:flex lg:gap-8">
      {navLinks.map((link) => (
        <NavItem
          key={link.label}
          label={link.label}
          href={link.href}
        />
      ))}
    </nav>
  );
}

export default Navigation;

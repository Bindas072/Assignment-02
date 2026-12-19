import NavItem from "./NavItem";
import navLinks from "../../../assets/NavLink";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="border-t border-gray-200 bg-white px-6 py-5 md:hidden">
      <nav className="flex flex-col gap-5">
        {navLinks.map((link) => (
          <div key={link.label} onClick={onClose}>
            <NavItem
              label={link.label}
              href={link.href}
            />
          </div>
        ))}
      </nav>

      <div className="mt-6 flex flex-col gap-3">
        <button
          onClick={onClose}
          className="rounded-lg border border-gray-300 px-4 py-2.5 font-medium text-gray-700"
        >
          Login
        </button>

        <button
          onClick={onClose}
          className="rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white hover:bg-blue-700"
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default MobileMenu;

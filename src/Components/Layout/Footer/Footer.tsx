
import { Link } from "react-router-dom";
import navLinks from "../../../assets/NavLink";

function Footer() {
  return (
    <footer className="bg-[#17152F] text-gray-100">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                to={link.href}
                className="inline-block font-bold text-sm text-gray-300 transition-colors hover:text-purple-400  duration-300 hover:translate-x-1 "
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

      </div>
    </footer>
  );
}

export default Footer;

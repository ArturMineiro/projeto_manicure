import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { contact } from "../data/content";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Início", href: "#home" },
    { label: "Sobre", href: "#about" },
    { label: "Serviços", href: "#services" },
    { label: "Trabalhos", href: "#gallery" },
    // { label: "Brownies", href: "#brownies" }, // seção oculta por enquanto
    { label: "Contato", href: "#contact" },
  ];

  const solid = isScrolled || isMenuOpen;

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-blush/90 backdrop-blur-md shadow-sm shadow-brand-dark/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex justify-between items-center transition-all ${
            solid ? "h-16" : "h-20"
          }`}
        >
          <a href="#home" className="flex items-baseline gap-2 leading-none">
            <span className="font-serif italic text-3xl font-bold text-brand-dark">
              Leni
            </span>
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-gold">
              Manicure
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative text-sm font-medium text-ink/80 transition-colors hover:text-brand-primary after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-brand-primary after:transition-all hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-brand-dark px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-brand-primary"
            >
              Agendar
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-brand-dark hover:text-brand-primary"
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-brand-dark/10 bg-blush">
          <div className="px-6 pt-4 pb-6 space-y-1 text-center">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={toggleMenu}
                className="block py-3 font-serif text-xl text-brand-dark hover:text-brand-primary"
              >
                {item.label}
              </a>
            ))}
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={toggleMenu}
              className="btn-primary mt-4 w-full"
            >
              Agendar Horário
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;

import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-[#412653]/40 backdrop-blur-xl shadow-xl border-b border-[#D174D2]/20 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="text-2xl font-bold text-white">
            Noor ul ain
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("about")}
              className="text-gray-200 hover:text-white transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("academic")}
              className="text-gray-200 hover:text-white transition-colors"
            >
              Academic Projects
            </button>
            <button
              onClick={() => scrollToSection("marketing")}
              className="text-gray-200 hover:text-white transition-colors"
            >
              Marketing Work
            </button>
            <button
              onClick={() => scrollToSection("volunteer")}
              className="text-gray-200 hover:text-white transition-colors"
            >
              Volunteer Experience
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-[#E0563F] text-white px-6 py-2 rounded-full hover:bg-[#D174D2] transition-all shadow-lg hover:shadow-[#E0563F]/50"
            >
              Contact
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-[#D174D2]/20">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("about")}
                className="text-left text-gray-200 hover:text-white transition-colors py-2"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("academic")}
                className="text-left text-gray-200 hover:text-white transition-colors py-2"
              >
                Academic Projects
              </button>
              <button
                onClick={() => scrollToSection("marketing")}
                className="text-left text-gray-200 hover:text-white transition-colors py-2"
              >
                Marketing Work
              </button>
              <button
                onClick={() => scrollToSection("volunteer")}
                className="text-left text-gray-200 hover:text-white transition-colors py-2"
              >
                Volunteer Experience
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-left bg-[#E0563F] text-white px-6 py-2 rounded-full hover:bg-[#D174D2] transition-colors"
              >
                Contact
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

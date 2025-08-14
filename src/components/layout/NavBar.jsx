import { useState } from "react";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = ["Home", "Shop", "About", "Contact"];
  const navIcons = [
    { img: "/contact-icon.svg" },
    { img: "/search-icon.svg" },
    { img: "/love-icon.svg" },
    { img: "/cart-icon.svg" },
  ];

  return (
    <header className="w-full bg-white">
      <div className="flex items-center justify-between max-w-7xl lg:mx-20 px-4 py-6">
        <div className="flex items-center flex-shrink-0">
          <img src="/logo.svg" alt="logo" className="h-6 lg:h-12" />
        </div>

        <nav className="hidden md:flex space-x-10 font-poppins">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href="#"
              className="hover:text-gray-500 relative transition-all duration-300 hover:-translate-y-0.5
                 after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-black 
                 after:left-1/2 after:bottom-0 after:transition-all after:duration-300 
                 hover:after:w-full hover:after:left-0"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center space-x-6">
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <img
                src="/close-menu-icon.svg"
                alt="menu"
                className="h-6 w-6 text-black"
              />
            ) : (
              <img src="/open-menu-icon.svg" alt="menu" className="h-6 w-6" />
            )}
          </button>

          <div className="hidden md:flex items-center space-x-10">
            {navIcons.map((icon, index) => (
              <a className="transition-transform duration-300 hover:scale-110 hover:rotate-3" key={index} href="#">
                <img
                  src={icon.img}
                  alt="icon"
                  className="h-5 w-5 "
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-4 bg-white shadow-lg">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href="#"
              className="block text-gray-700 hover:text-black"
            >
              {link}
            </a>
          ))}
          <div className="flex space-x-6 pt-4 border-t">
            {navIcons.map((icon, index) => (
              <a key={index} href="#">
                <img
                  src={icon.img}
                  alt="icon"
                  className="h-5 w-5 transition-transform duration-300 hover:scale-110 hover:rotate-3"
                />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default NavBar;

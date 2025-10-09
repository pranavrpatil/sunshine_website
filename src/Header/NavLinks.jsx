import { Link, useLocation } from "react-router-dom";

const NavLinks = () => {
  const location = useLocation();
  const links = [
    { name: "Home", url: "/home" },
    { name: "Our Work", url: "/our-work" },
    { name: "About Us", url: "/about" },
    { name: "Careers", url: "/career" },
  ];

  return (
    <div className="flex gap-6 h-full items-center" style={{ color: "#b0b0b0" }}>
      {links.map((link, index) => {
        const isActive = location.pathname === link.url;

        return (
          <div
            key={index}
            className="border-b-[3px] h-full flex items-center text-lg px-4"
            style={{
              borderBottomColor: isActive ? "#ffbd20" : "transparent",
            }}
          >
            <Link
              to={link.url}
              style={{
                color: isActive ? "#ffbd20" : "#b0b0b0",
              }}
            >
              {link.name}
            </Link>
          </div>
        );
      })}
    </div>
  );
};

export default NavLinks;

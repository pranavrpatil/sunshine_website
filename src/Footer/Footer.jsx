import {
  IconBrandInstagram,
  IconBrandLinkedinFilled,
} from "@tabler/icons-react";
import footerLinks from "../Data/FooterData";
import { useLocation } from "react-router-dom";

const Footer = () => {
  const location = useLocation();

  return (
    <footer className="bg-[#2f2f2f] text-gray-300 pt-10 pb-6 px-6 sm:px-12 relative z-50">
      {/* Grid Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
        {/* Brand & Description */}
        <div>
          <h3 className="text-2xl font-bold text-yellow-400 mb-3">
            Sunshine Powertronics
          </h3>
          <p className="text-sm leading-relaxed text-gray-400 mb-4">
            Connect with top talent and exciting opportunities in IoT
            electronics
          </p>

          {/* Social Media Icons */}
          <div className="flex gap-3 mt-4">
            {[
              {
                Icon: IconBrandLinkedinFilled,
                url: "https://www.linkedin.com/company/uma-powertronics-pvt-ltd",
              },
              {
                Icon: IconBrandInstagram,
                url: "https://www.instagram.com/sunshine_powertronics/",
              },
            ].map(({ Icon, url }, i) => (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-700 rounded-full hover:bg-yellow-400 hover:text-black transition-colors duration-300 cursor-pointer inline-flex items-center justify-center"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Footer Links */}
        {footerLinks.map((item, idx) => (
          <div key={idx}>
            <h4 className="text-lg font-semibold text-yellow-400 mb-4">
              {item.title}
            </h4>
            <ul className="space-y-2">
              {item.link.map((link, index) => (
                <li
                  key={index}
                  className="text-sm text-gray-400 hover:text-yellow-400 transition-all duration-300 hover:translate-x-1 cursor-pointer"
                >
                  {link}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-600 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Sunshine Powertronics. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  BUSINESS_INFO,
  getNavLinks,
  getLocalizedBusinessName,
  getLocalizedBusinessTagline,
  getServiceLinks,
} from "@/config/constants";

export const Header: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === "es" ? "en" : "es");
  };

  const menuItems = getNavLinks(t);
  const serviceLinks = getServiceLinks(t);
  const displayBusinessName = getLocalizedBusinessName(t).replace(" SRL", "");
  const displayTagline = getLocalizedBusinessTagline(t);

  return (
    <header className="fixed top-0 w-full bg-(--color-bg-light)/90 backdrop-blur-md shadow-sm z-50 border-b border-(--color-primary)/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center space-x-3 transition-transform hover:scale-[1.02] duration-300"
        >
          <div className="bg-(--color-bg-light) w-10 h-10 md:w-11 md:h-11 rounded-xl shadow-md border border-(--color-primary)/20 p-1 overflow-hidden">
            <img
              src={BUSINESS_INFO.LOGO}
              alt={t("header.logo", { name: displayBusinessName })}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-black text-(--color-bg-dark) leading-tight tracking-tight">
              {displayBusinessName.toUpperCase()}
            </p>
            <p className="text-[10px] text-(--color-primary) font-bold uppercase tracking-[0.2em] -mt-0.5">
              {displayTagline}
            </p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center space-x-8">
          {menuItems.map((item) => {
            if (item.key !== "services") {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-(--color-bg-dark) hover:text-(--color-primary) transition-colors font-semibold text-sm relative py-2"
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div
                key={item.key}
                className="relative"
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <Link
                  to={item.path}
                  className="text-(--color-bg-dark) hover:text-(--color-primary) transition-colors font-semibold text-sm relative py-2 inline-flex items-center gap-1"
                >
                  {item.label}
                  <span
                    className={`transition-transform duration-200 ${isServicesOpen ? "rotate-180" : ""}`}
                  >
                    ▾
                  </span>
                </Link>

                {isServicesOpen && (
                  <div className="absolute top-full left-0 pt-2 w-72">
                    <div className="flex flex-col py-2 rounded-2xl border border-(--color-primary)/10 bg-(--color-surface) shadow-xl overflow-hidden">
                      {serviceLinks.map((service) => (
                        <Link
                          key={service.path}
                          to={service.path}
                          className="px-5 py-3 text-sm font-medium text-(--color-text-primary) hover:bg-(--color-surface-strong) hover:text-(--color-primary) transition-all"
                        >
                          {service.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center space-x-4">
          <button
            onClick={toggleLanguage}
            className="text-sm font-semibold text-(--color-bg-dark) hover:text-(--color-primary) transition-colors px-3 py-1 rounded-lg hover:bg-(--color-primary)/10"
          >
            {i18n.language === "es"
              ? t("header.language.en")
              : t("header.language.es")}
          </button>

          <Link
            to="/contact"
            className="hidden lg:flex items-center justify-center font-semibold transition-all duration-300 rounded-xl shadow-sm hover:shadow-md active:scale-[0.98] bg-(--color-primary) text-(--color-text-inverse) hover:bg-(--color-primary-hover) px-6 py-2.5 text-sm"
          >
            {t("header.cta")}
          </Link>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-(--color-bg-dark) text-2xl focus:outline-none p-2 rounded-lg hover:bg-(--color-primary)/10 transition-colors"
          >
            ☰
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden bg-(--color-bg-light) border-t border-(--color-primary)/20">
          <nav className="flex flex-col space-y-1 px-4 py-4">
            {menuItems.map((item) => {
              if (item.key !== "services") {
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="text-(--color-bg-dark) hover:text-(--color-primary) hover:bg-(--color-primary)/10 transition-all font-medium py-3 px-4 rounded-xl"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div
                  key={item.key}
                  className="rounded-xl overflow-hidden border border-(--color-primary)/10"
                >
                  <button
                    type="button"
                    className="w-full flex items-center justify-between text-(--color-bg-dark) hover:text-(--color-primary) hover:bg-(--color-primary)/10 transition-all font-medium py-3 px-4"
                    onClick={() => setIsMobileServicesOpen((prev) => !prev)}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`transition-transform duration-200 ${isMobileServicesOpen ? "rotate-180" : ""}`}
                    >
                      ▾
                    </span>
                  </button>

                  {isMobileServicesOpen && (
                    <div className="flex flex-col border-t border-(--color-primary)/10 bg-(--color-surface)">
                      {serviceLinks.map((service) => (
                        <Link
                          key={service.path}
                          to={service.path}
                          className="px-4 py-3 text-sm text-(--color-text-primary) hover:bg-(--color-surface-strong) hover:text-(--color-primary) transition-all"
                          onClick={() => {
                            setIsMenuOpen(false);
                            setIsMobileServicesOpen(false);
                          }}
                        >
                          {service.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <Link
              to="/contact"
              className="mt-2 flex items-center justify-center font-semibold transition-all duration-300 rounded-xl bg-(--color-primary) text-(--color-text-inverse) hover:bg-(--color-primary-hover) py-4 text-base w-full shadow-md"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("header.cta")}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

import "./CSS/Header.css";
import LanguageSelector from "./LangugeSelector";
import Carousel from "./Carousel";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function Header() {
  const { t } = useTranslation();
  return (
    <header id="header">
      <div className="header-slot left" />
      
      <Link to="/" className="header-slot center">
        <img src="/ultreia-logo.png" alt="Ultreia Logo" />
      </Link>

      <div className="header-slot right">
        <div className="right-content">
          <Link 
            id="about-us-link"
            to="/about-us"
          >
            {t("AboutUs")}
          </Link>
          <LanguageSelector />
        </div>
      </div>
    </header>
  );
}

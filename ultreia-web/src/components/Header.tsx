import "./CSS/Header.css";
import LanguageSelector from "./LangugeSelector";
import Carousel from "./Carousel";
import { useTranslation } from "react-i18next";

export default function Header() {
  const { t } = useTranslation();
  return (
    <>
      <header id="header">
        <div className="header-slot left" />
        
        <img src="/ultreia-logo.png" alt="Ultreia Logo" />

        <div className="header-slot right">
          <div className="right-content">
            <a id="about-us-link">{t("AboutUs")}</a>
            <LanguageSelector />
          </div>
        </div>
      </header>


      <Carousel />

    </>
  );
}

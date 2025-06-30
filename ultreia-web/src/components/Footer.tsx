import { Mail, MapPin, Phone } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import "./CSS/Footer.css";


export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer>
      <div>
        {/* Top bar: Logo and slogan */}
        <div className="footer-top-bar">
          <h2>ULTREIA ® </h2>
          <p>{t("UltreiaDescription")}</p>
        </div>

        {/* Main content: About, Contact, Social */}
        <div className="footer-grid">
          {/* Section: Contact information */}
          <div className="contact-info">
            <div>
              <MapPin />
              <span>Santiago de Compostela, Spain</span>
            </div>
            <div>
              <Mail />
              <span>contacto@portoactual.es</span>
            </div>
            <div>
              <Phone />
              <span>+34 981 56 39 59</span>
            </div>
            <div>
              <FaInstagram className="instagram-icon" />
              <a
                href="https://www.instagram.com/ultreia.joyeria/"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginLeft: "0.5rem" }}
              >
                @ultreia.joyeria
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar: Copyright */}
        <div className="bottom-bar mt-10 pt-6 border-t border-[var(--beige-color)]">
          <p>
            🇪🇸 <strong>Spain</strong> © {t("AllRightsReserved")}. Ultreia{" "}
            {new Date().getFullYear()}
          </p>
          <p className="italic mt-2">{t("UltreiaSlogan")}</p>
        </div>

        {/* New section: Designed and programmed by */}
        <div className="designed-by">
          <p>
            {t("DesignedBy")}{" "}
            <a
              href="https://www.linkedin.com/in/iagoportomontes/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Iago Porto
            </a>{" "}
            {t("And")}{" "}
            <a
              href="https://www.linkedin.com/in/laurablancopereiro/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Laura Blanco
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}

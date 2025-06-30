import { useTranslation } from "react-i18next";
import { useState } from "react";
import "./CSS/LanguageSelector.css";

const languages = [
  { code: "es", show: "ES", label: "Español" },
  { code: "gl", show: "GL", label: "Galego" },
  { code: "fr", show: "FR", label: "Français" },
  { code: "en", show: "EN", label: "English" },
];

export default function LanguageSelector() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);

  const currentLanguage = languages.find(
    (lang) => lang.code === i18n.language
  ) || languages[0];

  return (
    <div
      className="language-selector"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <a className="current-language">
        {currentLanguage.show}↓
      </a>
      {open && (
        <div className="dropdown">
          {languages.map((lang) => (
            <a
              key={lang.code}
              onClick={() => {
                i18n.changeLanguage(lang.code);
                setOpen(false);
              }}
              className="lang-option"
            >
              <span>{lang.label}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

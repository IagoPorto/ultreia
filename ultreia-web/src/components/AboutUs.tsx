import React from "react";
import { useTranslation } from "react-i18next";
import "./CSS/AboutUs.css";

export default function AboutUs() {
  const { t } = useTranslation();

  return (
    <main className="about-us">
      <h1>{t("AboutUs")}</h1>
      <p>
        {t("AboutUsText1")}
      </p>
    </main>
  );
}

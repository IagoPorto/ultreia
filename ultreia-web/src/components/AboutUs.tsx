import React from "react";
import { useTranslation } from "react-i18next";
import "./CSS/AboutUs.css";

export default function AboutUs() {
  const { t } = useTranslation();

  return (
    <main className="about-us">
      <h1 className="about-title">{t("AboutUs")}</h1>
      <section className="about-section fade-in">
        <h2>{t("OurMissionTitle")}</h2>
        <p>{t("AboutUsText1")}</p>
      </section>
      <section className="about-section fade-in delay-1">
        <h2>{t("OurCraftTitle")}</h2>
        <p>{t("AboutUsText2")}</p>
      </section>
      <section className="about-section fade-in delay-2">
        <h2>{t("OurInspirationTitle")}</h2>
        <p>{t("AboutUsText3")}</p>
      </section>
      <section className="about-section fade-in delay-3">
        <h2>{t("JoinUsTitle")}</h2>
        <p>{t("AboutUsText4")}</p>
      </section>
    </main>
  );
}

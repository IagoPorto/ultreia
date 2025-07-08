import React from "react";
import { useTranslation } from "react-i18next";
import "./CSS/AboutUs.css";
import artesania3 from "@assets/img/artesania3.webp";
import handring from "@assets/img/hand-ring.webp";
import pilgrim from "@assets/img/pilgrim.webp";

export default function AboutUs() {
  const { t } = useTranslation();

  return (
    <article className="about-us">
      <h1 className="about-title">{t("AboutUs")}</h1>

      <section className="about-section fade-in">
        <h2>{t("OurMissionTitle")}</h2>
        <div className="about-split">
          <p className="about-text">{t("AboutUsText1")}</p>
          <img
            src={handring}
            alt="Ultreia ring on hand"
            className="about-image-split"
          />
        </div>
      </section>

      <section className="about-section fade-in delay-1">
        <h2>{t("OurCraftTitle")}</h2>
        <div className="about-split">
          <p className="about-text">{t("AboutUsText2")}</p>
          <img
            src={artesania3}
            alt="Artisan jewelry, handcraft"
            className="about-image-split"
          />
        </div>
      </section>

      <section className="about-section fade-in delay-2">
        <h2>{t("OurInspirationTitle")}</h2>
        <div className="about-split">
          <p className="about-text">{t("AboutUsText3")}</p>
          <img
            src={pilgrim}
            alt="Pilgrim on the Camino de Santiago"
            className="about-image-split"
          />
        </div>
      </section>

      <section className="about-section fade-in delay-3">
        <h2>{t("JoinUsTitle")}</h2>
        <p>{t("AboutUsText4")}</p>
      </section>
    </article>
  );
}

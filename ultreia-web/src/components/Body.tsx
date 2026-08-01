import "./CSS/Body.css";
import PhotoCard from "./PhotoCard";
import { useTranslation } from "react-i18next";

export default function Body() {
  const { t } = useTranslation();

  return (
    <body id="body">
      <div className="photo-row">
        <PhotoCard
          imageSrc={`${import.meta.env.BASE_URL}Ultrei-main-ring-without-bg.png`}
          altText={t("UltreiaMainRing")}
          name={t("RingOfTheWay")}
          price="30€"
        />
        <PhotoCard
          imageSrc={`${import.meta.env.BASE_URL}bracelet.webp`}
          altText={t("UltreiaBracelet")}
          name={t("UltreiaBracelet")}
          price="20€"
        />
      </div>
    </body>
  );
}

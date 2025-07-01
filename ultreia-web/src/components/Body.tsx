import "./CSS/Body.css"; 
import PhotoCard from './PhotoCard';


export default function Body() {

  return (
    <>
      <div className="photo-row">
        <PhotoCard
          imageSrc="/Ultrei-main-ring-without-bg.png"
          altText="Anillo Ultreia"
          name="Alianza del Camino"
          price="30€"
        />
        <PhotoCard
          imageSrc="/bracelet.webp"
          altText="pulsera ultreia"
          name="Pulsera Ultreia"
          price="20€"
        />
    
      </div>
      <div className="photo-row">
        <PhotoCard
          imageSrc="/Ultrei-main-ring-without-bg.png"
          altText="Ultreia"
          name="Alianza"
          price="50€"
        />
        <PhotoCard
          imageSrc="/bracelet.webp"
          altText="pulsera"
          name="Pulsera"
          price="60€"
        />
  
      </div>
    </>




    
  );
}

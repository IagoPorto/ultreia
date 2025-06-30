import "./CSS/Body.css"; // create a new CSS file or reuse styles as needed

export default function Body() {
  return (
    <main>
      <div className="photo-row">
        <div className="photo-card">
          <img src="/Ultrei-main-ring-without-bg.png" alt="anillo ultreia" className="photo" />    
          <p className="product-name">Alianza del Camino</p>
          <p className="product-price">30€</p>
        </div>

        <div className="photo-card">
          <img src="/bracelet.webp" alt="pulsera ultreia" className="photo" />
          <p className="product-name">Pulsera Ultreia</p>
          <p className="product-price">20€</p>
        </div>
      </div>
    </main>


  );
}

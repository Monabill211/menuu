import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Img from "./img/download.jpg";
import Img2 from "./img/download (1).jpg";
import Img3 from "./img/download.jpg";

function App() {
  const settings = {
    dots: true, // نقاط تحت الصور
    infinite: true, // يعمل لوب
    speed: 1000, // سرعة التنقل
    slidesToShow: 1, // صورة واحدة في كل مرة
    slidesToScroll: 1, // يتحرك صورة صورة
    autoplay: true, // يتحرك تلقائي
    autoplaySpeed: 3000, // كل 3 ثواني
  };

  const images = [Img, Img2, Img3];

  return (
    <div style={{ width: "80%", margin: "auto", marginTop: "50px" }}>
      <h2 style={{ textAlign: "center" }}>Landing Page Slider</h2>
      <Slider {...settings}>
        {images.map((img, i) => (
          <div key={i}>
            <img
              src={img}
              alt={`slide-${i}`}
              style={{ width: "100%", borderRadius: "10px" }}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default App;

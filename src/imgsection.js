import React from "react";
import Img1 from "./img/download.jpg";
import Img2 from "./img/download.jpg";
import Img3 from "./img/download.jpg";
import Img4 from "./img/download.jpg";

import { useNavigate } from "react-router-dom";

export default function CircleGallery() {
  const navigate = useNavigate();

  const items = [
    { name: "العروض", img: Img1, section: "offers" },
    { name: "عروض الفرد", img: Img2, section: "maindash" },
    { name: "عروض الشلة", img: Img3, section: "meals" },
    { name: "المنيو", img: Img4, section: "maindash" },
  ];

  return (
    <div
      style={{
        margin: "50px auto",
        width: "90%",
        maxWidth: "1000px",
        display: "flex",
        justifyContent: "space-around",
        flexWrap: "wrap",
        gap: "20px",
      }}
    >
      {items.map((item, index) => (
        <div key={index} style={{ textAlign: "center" }}>
          <div
            style={{
              marginBottom: "10px",
              fontWeight: "bold",
              fontSize: "16px",
              color: "#ffcc00",
            }}
          >
            {item.name}
          </div>
          <img
            src={item.img}
            alt={item.name}
            onClick={() =>
              navigate("/menu", { state: { section: item.section } })
            }
            style={{
              width: "130px",
              height: "130px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "2px solid #e63946",
              cursor: "pointer",
            }}
          />
        </div>
      ))}
    </div>
  );
}

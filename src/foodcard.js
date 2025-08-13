import React, { useState } from "react";
import "./FoodCard.css";
import { v4 as uuidv4 } from "uuid";

export default function FoodCard({
  image,
  name,
  description,
  price,
  Beef,
  Chicken,
  Double,
  Single,
  Spicy,
  Normal,
  Medium,
}) {
  const id = uuidv4();
  const [showPopup, setShowPopup] = useState(false);
  const [count, setCount] = useState(1);

  const [level, setLevel] = useState(Normal);
  const [size, setSize] = useState(Single);
  const [meat, setMeat] = useState(Beef);

  function handleClick() {
    setShowPopup(true);
  }

  function addToCart() {
    const product = {
      id,
      image,
      name,
      description,
      price,
      count,
      level: String(level),
      size: String(size),
      meat: String(meat),
    };

    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
    existingCart.push(product);
    localStorage.setItem("cart", JSON.stringify(existingCart));
    setShowPopup(false);
  }

  return (
    <>
      <div className="food-card" id={id}>
        <img src={image} alt={name} className="food-img" />
        <h3 className="food-name">{name}</h3>
        <p className="food-desc">{description}</p>
        <p className="food-price">السعر: {price} جنيه</p>
        <button className="add-btn" onClick={handleClick}>
          +
        </button>
      </div>

      {showPopup && (
        <div className="popup-overlay" onClick={() => setShowPopup(false)}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={image}
              alt={name}
              style={{
                width: " 200px",
                height: "180px",
                margin: "5px auto",
              }}
            />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <h2 style={{ fontSize: "35px", color: "rgb(255, 204, 0)" }}>
                {name}
              </h2>
              <p style={{ color: "#c9c9c9" }}>{description}</p>
              <p style={{ color: "#ffcc00", fontSize: "22px" }}>
                السعر: {price} جنيه
              </p>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  margin: "10px 0 ",
                  border: "1px solid ",
                  padding: "10px",
                }}
              >
                <button
                  onClick={() => setCount(count + 1)}
                  style={{
                    background: "transparent",
                    color: "white",
                    fontSize: "15px",
                    width: "20px",
                  }}
                >
                  +
                </button>
                <h3 style={{ margin: "0 20px" }}>{count}</h3>
                <button
                  onClick={() => setCount(count - 1)}
                  disabled={count <= 1}
                  style={{
                    background: "transparent",
                    color: "white",
                    fontSize: "15px",
                    width: "20px",
                  }}
                >
                  -
                </button>
              </div>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                style={{
                  height: "30px",
                  background: "transparent",
                  color: " #fcbf49",
                }}
              >
                <option value={Normal}>{Normal}</option>
                <option value={Medium}>{Medium}</option>
                <option value={Spicy}>{Spicy}</option>
              </select>
              {Single && (
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  style={{
                    margin: "10px 0",
                    height: "30px",
                    background: "transparent",
                    color: " #fcbf49",
                  }}
                >
                  <option value={Single}>{Single}</option>
                  <option value={Double}>{Double}</option>
                </select>
              )}
              {Beef && (
                <select
                  value={meat}
                  onChange={(e) => setMeat(e.target.value)}
                  style={{
                    height: "30px",
                    background: "transparent",
                    color: " #fcbf49",
                  }}
                >
                  <option value={Beef}>{Beef}</option>
                  <option value={Chicken}>{Chicken}</option>
                </select>
              )}
            </div>

            {/* الكمية */}

            {/* اختيارات */}

            {/* أزرار */}
            <div style={{ marginTop: "185px" }}>
              <button
                onClick={addToCart}
                style={{
                  height: "40px",
                  width: "140px",
                  border: "none",
                  borderRadius: " 7px",
                  fontWeight: "bold",
                  fontSize: "15px",
                  background: "#f8f9fa",
                  cursor: "pointer",
                  top: "-175px",
                  position: "relative",
                }}
              >
                🛒 اضافة إلى السلة
              </button>
              <button
                onClick={() => setShowPopup(false)}
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "15px",
                  fontSize: "40px",
                  fontWeight: "bold",
                  background: "none",
                  color: "#e63946",
                  border: "none",
                  cursor: "pointer",
                }}
                aria-label="Close"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

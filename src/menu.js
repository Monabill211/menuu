// Meenu.jsx
import "./menu.css";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ScrollToBottomButton from "./scrollcart";
import Drenk from "./sections/drenks";
import Offers from "./sections/offers";
import Side from "./sections/sides";
import Meal from "./sections/meals";
import Extra from "./sections/extras";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Maindash from "./sections/maindesh";

export default function Meenu() {
  const location = useLocation();
  const [activeSection, setActiveSection] = useState("meals");
  const [cartItems, setCartItems] = useState([]);
  const [showOrderPopup, setShowOrderPopup] = useState(false);
  const [userDetails, setUserDetails] = useState({
    name: "",
    phone: "",
    address: "",
    mlhozh: "",
  });

  useEffect(() => {
    if (location.state?.section) {
      setActiveSection(location.state.section);
    }
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);
  }, [location.state]);

  const deleteItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem("cart");
  };

  const handleSendOrder = () => {
    let message = `🛒 الطلبات:\n`;
    let total = 0;

    cartItems.forEach((item, index) => {
      message += `\n${index + 1}- ${item.name}\nعدد: ${item.count}\nحجم: ${
        item.size
      }\nنوع: ${item.meat}\nمستوى: ${item.level}\n`;
      total += item.price * item.count;
    });

    message += `\n✅ الإجمالي: ${total} جنيه`;
    message += `\n\n👤 الاسم: ${userDetails.name}\n📞 رقم الهاتف: ${userDetails.phone}\n📍 العنوان: ${userDetails.address} ملوحظه:${userDetails.mlhozh}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/?text=${encodedMessage}`, "_blank");
    setShowOrderPopup(false);
  };

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.count,
    0
  );

  return (
    <div>
      <div className="scroll-bar">
        <div className="scroll-items">
          <h3 onClick={() => setActiveSection("offers")}>العروض</h3>
          <h3 onClick={() => setActiveSection("maindash")}>الوجبات</h3>
          <h3 onClick={() => setActiveSection("meals")}>الوجبات العائلية</h3>
          <h3 onClick={() => setActiveSection("extras")}>اضافات</h3>
          <h3 onClick={() => setActiveSection("sides")}>الاطباق الجانبية</h3>
          <h3 onClick={() => setActiveSection("drinks")}>مشروبات</h3>
        </div>
      </div>

      <div className="continer" style={{ display: "flex", flexWrap: "wrap" }}>
        {activeSection === "offers" && <Offers />}
        {activeSection === "drinks" && <Drenk />}
        {activeSection === "sides" && <Side />}
        {activeSection === "meals" && <Meal />}
        {activeSection === "extras" && <Extra />}
        {activeSection === "maindash" && <Maindash />}
      </div>

      <div
        className="cart"
        style={{
          color: "#ffcc00",
          border: "1px solid",
          marginTop: "50px",
          padding: "30px",
          borderRadius: "5px",
        }}
      >
        <h2 style={{ fontSize: "32px", textAlign: "center" }}>🛒 السلة</h2>
        {cartItems.length === 0 ? (
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <ShoppingCartIcon style={{ fontSize: "80px" }} />
            <h3>السلة فارغة</h3>
          </div>
        ) : (
          <div>
            {cartItems.map((item, index) => (
              <div
                key={item.id + index}
                style={{
                  border: "1px solid #ffcc00",
                  borderRadius: "10px",
                  padding: "10px",
                  margin: "10px 0",
                  color: "white",
                }}
              >
                <h3>{item.name}</h3>
                <p>العدد: {item.count}</p>
                <p>الحجم: {item.size}</p>
                <p>النوع: {item.meat}</p>
                <p>المستوى: {item.level}</p>
                <p>السعر: {item.price * item.count} جنيه</p>
                <button
                  onClick={() => deleteItem(item.id)}
                  style={{
                    backgroundColor: "red",
                    color: "white",
                    padding: "5px 10px",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  حذف الطلب
                </button>
              </div>
            ))}

            <h3 style={{ marginTop: "20px" }}>الإجمالي: {totalPrice} جنيه</h3>

            <div style={{ marginTop: "20px" }}>
              <button
                onClick={() => setShowOrderPopup(true)}
                style={{
                  backgroundColor: "#ffc107",
                  color: "white",
                  padding: "10px 15px",
                  border: "none",
                  borderRadius: "5px",
                  marginRight: "10px",
                  cursor: "pointer",
                }}
              >
                إكمال الطلب
              </button>
              <button
                onClick={clearCart}
                style={{
                  backgroundColor: "#dc3545",
                  color: "white",
                  padding: "10px 15px",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                حذف كل الطلبات
              </button>
            </div>
          </div>
        )}
      </div>

      {showOrderPopup && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            height: "100vh",
            width: "100vw",
            backgroundColor: "rgba(0,0,0,0.8)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "rgb(115 113 113 / 76%)",
              padding: "30px",
              borderRadius: "10px",
              width: "90%",
              maxWidth: "500px",
              position: "relative",
            }}
          >
            <button
              onClick={() => setShowOrderPopup(false)}
              style={{
                position: "absolute",
                top: "10px",
                right: "15px",
                fontSize: "20px",
                background: "transparent",
                border: "none",
                cursor: "pointer",
              }}
            >
              ❌
            </button>
            <h3>معلومات العميل:</h3>
            <input
              type="text"
              placeholder="الاسم"
              value={userDetails.name}
              onChange={(e) =>
                setUserDetails({ ...userDetails, name: e.target.value })
              }
              style={{ width: "100%", margin: "10px 0", padding: "8px" }}
            />
            <input
              type="text"
              placeholder="رقم الهاتف"
              value={userDetails.phone}
              onChange={(e) =>
                setUserDetails({ ...userDetails, phone: e.target.value })
              }
              style={{ width: "100%", margin: "10px 0", padding: "8px" }}
            />
            <textarea
              placeholder="العنوان بالتفصيل"
              value={userDetails.address}
              onChange={(e) =>
                setUserDetails({ ...userDetails, address: e.target.value })
              }
              style={{ width: "100%", margin: "10px 0", padding: "8px" }}
            ></textarea>
            <textarea
              placeholder="اضافة ملحوظة"
              value={userDetails.mlhozh}
              onChange={(e) =>
                setUserDetails({ ...userDetails, mlhozh: e.target.value })
              }
              style={{ width: "100%", margin: "10px 0", padding: "8px" }}
            ></textarea>
            <button
              onClick={handleSendOrder}
              style={{
                backgroundColor: "#25D366",
                color: "white",
                padding: "10px",
                width: "100%",
                border: "none",
                borderRadius: "5px",
                marginTop: "10px",
              }}
            >
              إرسال الطلب
            </button>
          </div>
        </div>
      )}

      <ScrollToBottomButton />
    </div>
  );
}

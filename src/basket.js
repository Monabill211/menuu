import React, { useEffect, useState } from "react";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [userDetails, setUserDetails] = useState({
    name: "",
    phone: "",
    address: "",
    mlhozh: "",
  });

  // cartItems.map((item, index) => {
  //   console.log("item.name:", item.name);
  //   console.log("item.image:", item.image);
  //   console.log("item.description:", item.description);
  //   console.log("item.count:", item.count);
  //   console.log("item.level:", item.level);
  //   console.log("item.size:", item.size);
  //   console.log("item.meat:", item.meat);
  //   console.log("item.totalPrice:", item.price * item.count);
  // });
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.count,
    0
  );
  const totalCount = cartItems.reduce((acc, item) => acc + item.count, 0);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);
  }, []);

  const handleDelete = (indexToDelete) => {
    const updatedCart = cartItems.filter((_, index) => index !== indexToDelete);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const handleClearCart = () => {
    setCartItems([]);
    localStorage.removeItem("cart");
  };

  const handleSendOrder = () => {
    const { name, phone, address } = userDetails;
    if (!name || !phone || !address) {
      alert("يرجى إدخال جميع البيانات");
      return;
    }

    let message = `🛒 الطلبات:\n`;
    cartItems.forEach((item, index) => {
      message += `\n${index + 1}) ${item.name} - ${item.count}x = ${
        item.price * item.count
      } جنيه\n- الحجم: ${item.size}\n- المستوى: ${item.level}\n- النوع: ${
        item.meat
      }\n`;
    });

    message += `\n✅ الإجمالي: ${totalPrice} جنيه`;
    message += `\n\n👤 الاسم: ${userDetails.name}\n📞 رقم الهاتف: ${userDetails.phone}\n📍 العنوان: ${userDetails.address} ملوحظه:${userDetails.mlhozh}`;

    const whatsappURL = `https://wa.me/201234567890?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappURL, "_blank");
  };

  if (cartItems.length === 0) {
    return (
      <div>
        <h2 style={{ color: "#ffcc00" }}>السلة</h2>
        <div
          style={{
            color: "#ffcc00",
            border: "1px solid",
            width: "fit-content",
            textAlign: "center",
            margin: "100px auto",
            padding: "100px",
            borderRadius: "5px",
          }}
        >
          <ShoppingCartIcon
            style={{ fontSize: "100px", marginBottom: "32px" }}
          />
          <h2 style={{ fontSize: "50px" }}>السلة فارغة</h2>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ color: "#ffcc00", textAlign: "center" }}>السلة</h2>
      {cartItems.map((item, index) => (
        <div
          key={item.id + index}
          style={{
            border: "1px solid #ffcc00",
            borderRadius: "10px",
            padding: "15px",
            margin: "15px 0",
            color: "white",
            position: "relative",
          }}
        >
          <button
            onClick={() => handleDelete(index)}
            style={{
              position: "absolute",
              top: "10px",
              left: "10px",
              backgroundColor: "transparent",
              border: "none",
              color: "#ff4d4d",
              fontSize: "24px",
              cursor: "pointer",
            }}
          >
            ❌
          </button>
          <img src={item.image} width="100" />
          <h3>{item.name}</h3>

          <p>{item.description}</p>
          <p>العدد: {item.count}</p>
          <p>المستوى: {item.level}</p>
          <p>الحجم: {item.size}</p>
          <p>النوع: {item.meat}</p>
          <p>السعر: {item.price * item.count} جنيه</p>
        </div>
      ))}

      <h3 style={{ color: "#ffcc00", textAlign: "center" }}>
        الإجمالي: {totalPrice} جنيه
      </h3>
      <h4 style={{ color: "#ffcc00", textAlign: "center" }}>
        عدد الوجبات: {totalCount}
      </h4>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <button
          onClick={() => setShowForm(true)}
          style={{
            backgroundColor: "#ffc107",
            color: "black",
            border: "none",
            padding: "10px 20px",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "18px",
          }}
        >
          🛒 إكمال الطلب
        </button>

        <button
          onClick={handleClearCart}
          style={{
            backgroundColor: "#ff4d4d",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "18px",
          }}
        >
          🗑️ حذف الكل
        </button>
      </div>
      {showForm && (
        <div
          onClick={() => setShowForm(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            height: "100vh",
            width: "100vw",
            backgroundColor: "rgba(0,0,0,0.8)",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            zIndex: 9999,
            paddingTop: "100px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "rgb(115 113 113 / 76%)",
              padding: "30px",
              borderRadius: "10px",
              width: "90%",
              maxWidth: "500px",
              position: "relative",
            }}
          >
            <h3 style={{ marginBottom: "10px", color: "#333" }}>
              معلومات العميل:
            </h3>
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
    </div>
  );
}

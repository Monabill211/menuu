import React from "react";
import "./Footer.css";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#161614a8",
        padding: "20px",
        textAlign: "center",
        fontSize: "14px",
        direction: "rtl",
        marginTop: "30px",
      }}
    >
      <div
        style={{
          marginBottom: "10px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        <a href="#" style={{ textDecoration: "none", color: "#fff" }}>
          سياسة الاسترجاع
        </a>
        <a href="#" style={{ textDecoration: "none", color: "#fff" }}>
          الشروط و الاحكام
        </a>
        <a href="#" style={{ textDecoration: "none", color: "#fff" }}>
          سياسة الخصوصية
        </a>
        <a href="#" style={{ textDecoration: "none", color: "#fff" }}>
          طلبات التوظيف
        </a>
        <a href="#" style={{ textDecoration: "none", color: "#fff" }}>
          اتصل بنا
        </a>
        <a href="#" style={{ textDecoration: "none", color: "#fff" }}>
          name
        </a>
        <a href="#" style={{ textDecoration: "none", color: "#fff" }}>
          <FacebookIcon />
        </a>
        <a href="#" style={{ textDecoration: "none", color: "#fff" }}>
          <InstagramIcon />
        </a>
      </div>

      <div style={{ color: "#666" }}>© 2025 name. All Rights Reserved</div>
    </footer>
  );
}

import React, { useEffect, useState } from "react";
import "./scrollcart.css";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function ScrollToBottomButton() {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.innerHeight + window.scrollY;
      const pageHeight = document.documentElement.scrollHeight;

      // لو قرب من الآخر بس لسه موصلش
      if (scrollPosition < pageHeight - 100 && window.innerWidth < 768) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  };

  return (
    showButton && (
      <button className="scroll-to-bottom-btn" onClick={scrollToBottom}>
        السلة <ShoppingCartIcon />
      </button>
    )
  );
}

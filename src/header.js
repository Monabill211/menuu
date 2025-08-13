import "./header.css";
import { useState } from "react";
import DehazeIcon from "@mui/icons-material/Dehaze";
import { Link } from "react-router-dom";
function Header() {
  //     const color = [
  //  #ff3c38
  //  #e63946
  //  #ffcc00
  //  #fcbf49
  //  #f8f9fa
  //  #eaeaea
  //  #ff6f00
  //  #ff914d

  //     ]

  const [isstyled, setisstyled] = useState(true);

  function handelClickToggol() {
    if (isstyled === true) {
      setisstyled(false);
    } else {
      setisstyled(true);
    }
  }
  function handl() {
    if (isstyled === true) {
      setisstyled(false);
    } else {
      setisstyled(true);
    }
  }

  return (
    <>
      <div className="header">
        <div className="toggle-servse" onClick={handelClickToggol}>
          <DehazeIcon style={{ fontSize: "30px", marginRight: "30px" }} />
        </div>
        <div className="logo">
          <h1>LOGO</h1>
        </div>
        <div className="servse">
          <Link to="/">
            {" "}
            <h3>الرئسية</h3>
          </Link>
          <Link to="/menu">
            {" "}
            <h3>المنيو</h3>
          </Link>
          <Link to="/cart">
            <h3>السلة</h3>
          </Link>
        </div>
        <div className="hotline" style={{ marginLeft: "30px" }}>
          <h2>19999</h2>
        </div>{" "}
        {/* <h5>EN</h5> */}
      </div>{" "}
      <div
        className="show"
        style={
          isstyled
            ? {
                right: "-246px",
              }
            : {
                right: "0",
              }
        }
      >
        <h1 onClick={handl}>X</h1>
        <div
          style={{
            marginTop: "30px",
            fontWeight: "bold",
            color: " #fcbf49",
            fontSize: "35px",
          }}
        >
          LOGO
        </div>
        <div className="servse2" onClick={() => setTimeout(handl, 10)}>
          <Link to="/">
            <h3>الرئسية</h3>
          </Link>
          <Link to="/menu">
            <h3 style={{ cursor: "pointer" }}>المنيو</h3>
          </Link>
          <Link to="/cart">
            <h3>السلة</h3>
          </Link>
        </div>
        <h2 style={{ color: "#e63946", marginTop: "30px" }}>19999</h2>
      </div>
    </>
  );
}

export default Header;

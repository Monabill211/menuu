import Imglanding from "./imglanding";
import CircleGallery from "./imgsection";
import Offer from "./offer";
function Landing() {
  return (
    <div className="App">
      LA
      <Imglanding />
      <CircleGallery />
      <h1
        style={{
          color: "#ffcc00",
          fontWeight: "bold",
          textAlign: "start",
          marginRight: "40px",
          cursor: "pointer",
        }}
      >
        افضل العروض
      </h1>
      <div>
        {" "}
        <Offer />{" "}
      </div>
    </div>
  );
}

export default Landing;

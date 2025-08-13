import FoodCard from "./foodcard";
import Img from "../src/sections/maindashImg/s-1738104546238085.jpg";

function Offer() {
  return (
    <div className="App" style={{ display: "flex" }}>
      <FoodCard
        image={Img}
        name="برجر و تشكين"
        description=" برجر و 5 قطع فريد تشكين"
        price="250"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />
      <FoodCard
        image={Img}
        name="برجر و تشكين"
        description=" برجر و 5 قطع فريد تشكين"
        price="250"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />
    </div>
  );
}

export default Offer;

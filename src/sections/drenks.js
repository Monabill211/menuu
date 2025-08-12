import img from "./drenksImg/download.jpeg";
import img1 from "./drenksImg/s-1738101309792892.jpg";
import img2 from "./drenksImg/s-1738101973964005.jpg";
import FoodCard from "../foodcard";

export default function Drenk() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      <FoodCard image={img} name="بيبس " description="بيبس v7" price="25" />{" "}
      <FoodCard image={img2} name="عصير" description="عصير جهينه" price="20" />{" "}
      <FoodCard
        image={img1}
        name="مياه معدنيه "
        description=" مياه"
        price="15"
      />{" "}
    </div>
  );
}

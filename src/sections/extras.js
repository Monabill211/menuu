import img from "./extraImg/s-1738099268412323.jpg";
import img1 from "./extraImg/s-1738099477398621.jpg";
import img2 from "./extraImg/s-1738099679583401.jpg";
import img3 from "./extraImg/s-1738100023841606.jpg";
import img4 from "./extraImg/s-1738099679583401.jpg";
import img5 from "./extraImg/s-1738101042863430.jpg";
import img6 from "./extraImg/s-1753016397525776.jpg";
import FoodCard from "../foodcard";
export default function Extra() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      <FoodCard image={img} name="ماينويز" description="" price="25" />{" "}
      <FoodCard image={img1} name="اوزند ايلاند" description="" price="20" />{" "}
      <FoodCard image={img2} name=" سويت شيلى " description="" price="15" />{" "}
      <FoodCard
        image={img3}
        name=" تايجر صوص اسبايسى "
        description=""
        price="25"
      />{" "}
      <FoodCard image={img4} name="صوص  باربيكيو" description=" " price="35" />{" "}
      <FoodCard image={img5} name="رايزو صغير" description="" price="45" />{" "}
      <FoodCard image={img6} name="رايزو كبير" description=" " price="55" />{" "}
    </div>
  );
}

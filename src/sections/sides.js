import img from "./sideImg/s-1738098443621273.jpg";
import img2 from "./sideImg/s-1738098774861363.jpg";
import img3 from "./sideImg/s-1753018029969781.jpg";
import img4 from "./sideImg/s-1738098443621273.jpg";
import img5 from "./sideImg/s-1738098774861363.jpg";
import FoodCard from "../foodcard";
export default function Side() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      <FoodCard
        image={img}
        name="تشيز "
        description="فريز + صوص جبنه"
        price="30"
      />{" "}
      <FoodCard image={img2} name="فريز" description="فريز + صوص " price="90" />{" "}
      <FoodCard
        image={img3}
        name="قنبلة"
        description="رز + فريز + تكشين استربس"
        price="25"
      />
      <FoodCard
        image={img4}
        name="قنبلة تانيه "
        description=" فريز + +صوص "
        price="40"
      />
      <FoodCard
        image={img5}
        name="فريز"
        description="  فريز + +صوص "
        price="60"
      />
    </div>
  );
}

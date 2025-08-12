import img from "./mealImg/s-1738411469735561.jpg";
import img2 from "./mealImg/s-1738411469735561.jpg";
import FoodCard from "../foodcard";
export default function Meal() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      <FoodCard
        image={img}
        name="وجبة العيلة الكبيره"
        description="10قطع فريد تشكين + فريز + 5 عيش "
        price="500"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />{" "}
      <FoodCard
        image={img2}
        name="وجبة العيله"
        description="8قطع فريد تكشين + فريز + صوص + عيش "
        price="290"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />{" "}
      <FoodCard
        image={img2}
        name="بوكس اللمه"
        description="15قطع فريد تشيكن + 3 صوص + فريز + 5عيش "
        price="605"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />{" "}
      <FoodCard
        image={img}
        name="بوكس الشلة"
        description="5 قطع فريد تشكين "
        price="255"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />{" "}
    </div>
  );
}

import img from "./maindashImg/s-1738104546238085.jpg";
import img1 from "./maindashImg/s-1738104687623358.jpg";
import img2 from "./maindashImg/s-173816783921675.jpg";
import img3 from "./maindashImg/s-1738104546238085.jpg";
import FoodCard from "../foodcard";

export default function Offers() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      <FoodCard
        image={img}
        name="بوكس قطعتين"
        description="قطعتين فريد تشكين + فريز + عيش"
        price="250"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />{" "}
      <FoodCard
        image={img1}
        name="بوكس المسحب"
        description="7قطع مسحب + 2 صوص + فريو "
        price="200"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />{" "}
      <FoodCard
        image={img2}
        name="بوكس لدمار"
        description="5قطع فريد تشكن"
        price="150"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />{" "}
      <FoodCard
        image={img3}
        name="بوكس الجامد"
        description="قطعتين فريد تكشن + فريز + عيش"
        price="150"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />{" "}
      <FoodCard
        image={img}
        name="بوكس قطعتين"
        description="قطعتين فريد تشكين + فريز + عيش"
        price="250"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />{" "}
      <FoodCard
        image={img1}
        name="بوكس المسحب"
        description="7قطع مسحب + 2 صوص + فريو "
        price="200"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />{" "}
      <FoodCard
        image={img2}
        name="بوكس لدمار"
        description="5قطع فريد تشكن"
        price="150"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />{" "}
      <FoodCard
        image={img3}
        name="بوكس الجامد"
        description="قطعتين فريد تكشن + فريز + عيش"
        price="150"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />{" "}
    </div>
  );
}

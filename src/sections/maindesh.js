import img from "./maindashImg/s-1738104546238085.jpg";
import img1 from "./maindashImg/s-1738104687623358.jpg";
import img2 from "./maindashImg/s-173816783921675.jpg";
import img3 from "./maindashImg/s-1738104546238085.jpg";
import img4 from "./maindashImg/s-1738168036400391.jpg";
import img5 from "./maindashImg/s-1738105605220924.jpg";
import img6 from "./maindashImg/s-1738407027769481.jpg";
import img7 from "./maindashImg/s-1738171932749994.jpg";
import FoodCard from "../foodcard";
export default function Maindash() {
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
        image={img4}
        name="طلب الدمار "
        description=" 5قطع فريد تشكن"
        price="100"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />{" "}
      <FoodCard
        image={img5}
        name="بوكس الدمار "
        description=" 5قطع فريد تشكن"
        price="215"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />{" "}
      <FoodCard
        image={img6}
        name="  برجر جامد "
        description=" 5قطع فريد تشكن"
        price="620"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
        Double="Double"
        Single="Single"
        Beef="Beef"
        Chicken="Chicken"
      />{" "}
      <FoodCard
        image={img2}
        name="بوكس الدمار "
        description=" 5قطع فريد تشكن"
        price="105"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />{" "}
      <FoodCard
        image={img5}
        name="بوكس الدمار "
        description=" 5قطع فريد تشكن"
        price="150"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />{" "}
      <FoodCard
        image={img}
        name="بوكس الدمار "
        description=" 5قطع فريد تشكن"
        price="150"
        Spicy="حار"
        Medium="وسط"
        Normal="عادي"
      />{" "}
    </div>
  );
}

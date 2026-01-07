import { use } from "react";
import Food from "./Food";
export default function Foods({ foodsPromise }) {
  const foods = use(foodsPromise);

  return (
    <div className="col-span-full lg:col-span-9 grid lg:grid-cols-4 gap-4">
      {foods.foods.map((food) => {
        return <Food key={food.id} food={food}></Food>;
      })}
    </div>
  );
}

export default function Food({ food }) {
  return (
    <div className=" p-5 bg-[#fedf00] rounded-xl">
      <img className="rounded-md object-contain" src={food.foodImg}></img>
      <h3 className="my-2 font-bold text-2xl">{food.title}</h3>
      <div className="flex justify-between font-semibold gap-4">
        <h3 className="font-semibold">Category : {food.category}</h3>
        <p>Price : {food.price} TK</p>
      </div>
    </div>
  );
}

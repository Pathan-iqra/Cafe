import { Mealdata } from "./Data/Data";
export const OurFood = () => {
  return (
    <>
      <div className="w-[90] mx-auto mt-[100px] ">
        <div>
          <h1 className="text-center text-[#fbc532] text-4xl fond-bold py-6 gap-2">
            Our Food
          </h1>
        </div>

        <div className="grid md:grid-cols-2 sm:grid-cols-1 lg:grid-cols-4 py-6 gap-2">
          {Mealdata.map((meal, i) => (
            <div className="flex justify-center flex-col items-center" key={i}>
              <div>
                <img
                  src={meal.img}
                  alt=""
                  className="w-[250px] h-[200px] rounded-lg object-cover"
                />
              </div>
              <div className="flex justify-center py-2 px-4 flex-col items-center">
                <p className="text-xl font-semibold uppercase">{meal.title}</p>
                <p className="text-xl font-semibold uppercase">{meal.price}</p>
                <button className="bg-black w-[100px] text-white rounded-md my-6 py-[10px] text-[15px] hover:text-[#fbc531] font-semibold">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

import { useEffect, useState } from "react";
import food1 from "/food1.jpg";
import food2 from "/food2.jpg";
import food3 from "/food3.jpg";

import { FaChevronRight } from "react-icons/fa";
import { FaChevronLeft } from "react-icons/fa6";

export const Hero = () => {
  const data = [food1, food2, food3];
  const [slider, setSlider] = useState(0);

  const handlePlus = () => {
    setSlider(slider == data.length - 1 ? 0 : slider + 1);
  };

  const handleMinus = () => {
    setSlider(slider == 0 ? data.length - 1 : slider - 1);
  };

  useEffect(() => {
    const sliderClear = setInterval(() => {
      handlePlus();
    }, 2000);
    return () => clearInterval(sliderClear);
  }, [slider]);
  return (
    <>
      <div className="mt-[90px]">
        <div className="w-[90%] mx-auto h-[80vh] my-5 relative ">
          {data.map((item, i) => (
            <div key={i} className={`${slider === i ? "block" : "hidden"}`}>
              <img
                src={item}
                alt="h"
                className="w-full h-[80vh] rounded-2xl object-cover"
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between w-full px-5 absolute top-[50%] text-yellow ">
          <FaChevronLeft
            size={30}
            className="cursor-pointer"
            onClick={handleMinus}
          />
          <FaChevronRight
            size={30}
            className="cursor-pointer"
            onClick={handlePlus}
          />
        </div>
      </div>
    </>
  );
};

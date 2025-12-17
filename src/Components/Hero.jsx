import { useEffect, useState } from "react";
import cof1 from "/cof1.avif";
import food3 from "/food3.jpg";
import cof3 from "/cof3.avif";

import { FaChevronRight, FaChevronLeft } from "react-icons/fa6";

export const Hero = () => {
  const data = [cof1, food3, cof3];
  const [slider, setSlider] = useState(0);

  const handlePlus = () => {
    setSlider(slider === data.length - 1 ? 0 : slider + 1);
  };

  const handleMinus = () => {
    setSlider(slider === 0 ? data.length - 1 : slider - 1);
  };

  useEffect(() => {
    const interval = setInterval(handlePlus, 3000);
    return () => clearInterval(interval);
  }, [slider]);

  return (
    <div className="mt-[90px]">
      <div className="w-[90%] mx-auto h-[80vh] relative overflow-hidden rounded-2xl">
        {data.map((item, i) => (
          <img
            key={i}
            src={item}
            className={`absolute w-full h-full object-cover transition-opacity duration-700 ${
              slider === i ? "opacity-100" : "opacity-0"
            }`}
            alt="coffee"
          />
        ))}

        {/* LEFT BUTTON */}
        <FaChevronLeft
          size={35}
          onClick={handleMinus}
          className="absolute top-1/2 left-5 -translate-y-1/2 text-white cursor-pointer bg-black/40 p-2 rounded-full"
        />

        {/* RIGHT BUTTON */}
        <FaChevronRight
          size={35}
          onClick={handlePlus}
          className="absolute top-1/2 right-5 -translate-y-1/2 text-white cursor-pointer bg-black/40 p-2 rounded-full"
        />
      </div>
    </div>
  );
};

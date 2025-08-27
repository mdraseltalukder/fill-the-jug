import { useState } from "react";
import Jug from "./Jug";

const Filler = () => {
  const [fillingWater, setFillingWater] = useState(0);

  const fillWater = () => {
    setFillingWater((prev) => {
      if (prev === 0) {
        return 1;
      }

      const change = prev + prev * 0.4;

      if (change >= 100) {
        return 100;
      }
      return change;
    });
  };
  const emptyWater = () => {
    setFillingWater((prev) => {
      const change = prev - prev * 0.4;

      if (change < 1) {
        return 0;
      }
      return change;
    });
  };

  return (
    <>
      <div className="w-[400px] h-[700px] border-4 border-t-0 rounded-b-sm border-gray-500 relative overflow-hidden">
        <Jug fillingWater={fillingWater} />
        <span className="flex items-center justify-center absolute bottom-[10%] left-1/2 -translate-x-1/2 text-4xl font-bold text-gray-700 animate-pulse">
          {Math.round(fillingWater)}%
        </span>
      </div>
      <div className="mx-auto flex items-center justify-center mt-4">
        <button
          onClick={fillWater}
          className="text-3xl w-15 h-15 text-white bg-green-500 rounded-full mr-4 hover:scale-95 duration-300 cursor-pointer"
        >
          &#8593;
        </button>
        <button
          onClick={emptyWater}
          className="text-3xl w-15 h-15 text-white bg-red-500 rounded-full hover:scale-95 duration-300 cursor-pointer"
        >
          &#8595;
        </button>
      </div>
    </>
  );
};

export default Filler;

import Image from "next/image";
import React from "react";
import CountDown from "./CountDown";


const Offer = () => {
  return (
    <div className="bg-[#F0F0F0] h-screen flex flex-col md:flex-row md:justify-between md:h-[70vh]">
      {/* TEXT CONTAINER */}
      <div className="flex-1 flex flex-col justify-center items-center text-center gap-8 p-6">
        <h1 className="text-[#B76E79] text-5xl font-bold xl:text-6xl">Delicious Kürtőskalács - Chimney Cake </h1>
        <p className="text-[#B76E79] xl:text-xl">
          A sweet, spiral pastry with a caramelized crust and soft, fluffy inside, often coated in cinnamon or sugar.
        </p>
        <CountDown/>
        <button className="bg-[#B76E79] text-white rounded-md py-3 px-6">Order Now</button>
      </div>
      {/* IMAGE CONTAINER */}
      <div className="flex-1 w-full relative md:h-full">
        <Image src="/temporary/chimney1.png" alt="" fill className="object-contain" />
      </div>
    </div>
  );
};

export default Offer;
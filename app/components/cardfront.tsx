import React from "react";
import Image from "next/image";

const CardFront = () => {
  return (
    <div
      className="flex h-screen items-center justify-center bg-black
    "
    >
      <div className="relative w-[502px] h-[288px] bg-white">
        <Image
          src="/images/Logomark-bottom-white.png"
          alt=""
          width={149}
          height={247}
          className="absolute bottom-0 left-0"
        />

        <Image
          src="/images/Logomark-top-white.png"
          alt=""
          width={149}
          height={247}
          className="absolute top-0 right-0"
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <Image src="/images/logo.png" alt="" width={29} height={48} />
          <span className="text-2xl font-bold text-gray-900">Sisyphus</span>
        </div>
      </div>
    </div>
  );
};

export default CardFront;

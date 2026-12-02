import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.png";

function Logo() {
  return (
    <Link href="/">
      <div className="flex flex-row items-center gap-4 z-10">
        <div className="shrink-0">
          <Image
            src={logo}
            width={65}
            height={65}
            quality={80}
            alt="The Club Up Logo"
            className="lg:w-18.75 lg:h-18.75 xl:w-22.75 xl:h-22.75  object-contain"
          />
        </div>
        <div className="flex flex-col lg:text-xl font-semibold text-black text-md">
          <span className="">CLub Up</span>
          <span>TKD Derventa</span>
        </div>
      </div>
    </Link>
  );
}

export default Logo;

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="h-screen pt-20 pattern-bg">
      <div className="w-[350px] mx-auto flex flex-col items-center rounded-3xl overflow-clip bg-white">
        <div className="hero-image"></div>
        <div className="p-6 flex flex-col items-center justify-center gap-y-4 text-center">
          <h1 className="font-extrabold text-neutral-950 text-xl ">
            Order Summary
          </h1>
          <p className="text-neutral-600 text-sm">
            You can now listen to millions of songs, audiobooks, and podcasts on
            any device anywhere you like!
          </p>
          <div className="flex items-center justify-between bg-neutral-50 rounded-lg p-2 w-full">
            <div className="flex items-center gap-x-4">
              <Image
                src={"/images/icon-music.svg"}
                alt="music icon"
                width={40}
                height={40}
              />
              <div>
                <h2 className="font-bold text-neutral-950 text-sm">Annual Plan</h2>
                <p className="text-neutral-600 text-sm">$59.99/year</p>
              </div>
            </div>

            <Link href={"#"} className="text-primary-700 text-sm underline ml-2">
              Change
            </Link>
          </div>
          <Link
            href={"#"}
            className="w-full bg-primary-700 drop-shadow-xl drop-shadow-primary-700/25 text-white p-2 rounded-lg hover:pointer hover:bg-primary-700/70"
          >
            Proceed to Payment
          </Link>
          <Link href={"#"} className="text-neutral-600 text-sm font-semibold hover:text-neutral-950">Cancel Order</Link>
        </div>
      </div>
    </div>
  );
}

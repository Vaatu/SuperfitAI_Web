import Image from "next/image";

export default function Hero() {
  return (
    <div className="lg:flex ">
      <div className="flex flex-col items-center justify-center gap-8 pt-14 text-center sm:pt-[7rem] lg:w-1/2 lg:items-baseline lg:justify-start lg:text-start">
        <h1 className="text-3xl font-bold text-primary sm:text-5xl md:text-6xl lg:text-7xl">
          Reach the next level with your personal AI Fitness Coach
        </h1>
        <p className="text-gray max-w-[50ch] text-sm sm:text-base">
          Combines human experience and AI technology to give you the best of
          what people and technology can offer.
        </p>
        <div className="flex gap-3">
          <a href="" target="_blank">
            <Image
              src="/Google-Play-Badge.svg"
              alt="Google Play Badge"
              width={175}
              height={52}
              quality={100}
            />
          </a>
          <a href="" target="_blank">
            <Image
              src="/App-Store-Badge.svg"
              alt="App Store Badge"
              width={175}
              height={52}
              quality={100}
            />
          </a>
        </div>
      </div>
      <div className="hidden bg-dark-gradient lg:absolute lg:right-0 lg:top-0 lg:block lg:h-[62.5rem] lg:w-[45vw] lg:rounded-s-[2.625rem] ">
        <Image
          src="/hero.png"
          alt="Superfit App"
          fill
          sizes="45vw, 62.5rem"
          className="object-cover"
        />
      </div>
    </div>
  );
}

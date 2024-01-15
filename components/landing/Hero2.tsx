import Image from "next/image";

export default function Hero2() {
  return (
    <div className="my-8 flex flex-col gap-3 lg:mt-[60vh] lg:h-[90vh] lg:flex-row">
      <div className="grid h-full w-[100%] items-center justify-center rounded-3xl bg-[url(/light-bg.png)] bg-cover py-12">
        <Image
          src="/logos/full-logo.png"
          alt="Superfit Logo"
          width={164}
          height={201}
        />
      </div>
      <div className="flex h-full flex-col justify-center gap-8 rounded-3xl bg-[#111819] bg-yellow-to-dark px-16 py-14">
        <h1 className="text-center text-4xl font-bold text-white md:text-7xl lg:text-start">
          The Evolution of A.I. Training & Nutrition is here
        </h1>
        <p className="text-center text-base text-[#CBD2DD] md:text-lg lg:text-start">
          Our aim is to offer personalized and enjoyable workout programs
          through the utilization of AI technology. Design exercise routines
          based on the body parts you wish to focus on. Keep track of and assess
          your advancement, weight, and any exercises that might be giving you
          difficulty.
        </p>
      </div>
    </div>
  );
}

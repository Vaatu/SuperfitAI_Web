import Image from "next/image";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600"],
});

export default function Steps() {
  return (
    <>
      <div className="my-32 text-center text-4xl font-extrabold text-primary md:text-5xl lg:text-6xl">
        <h2>How it works</h2>
      </div>
      <div className="min-[74rem]:justify-between flex flex-wrap justify-center gap-6">
        <div
          className={`w-full max-w-96 rounded-3xl bg-yellow-gradient pb-5 pl-7 pt-9`}
        >
          <div className="mb-8 flex justify-between pr-11">
            <Image src="/icons/box-2.svg" width={48} height={48} alt="step1" />
            <p>01</p>
          </div>
          <h3 className="text-4xl font-semibold sm:text-6xl">Setup</h3>
          <p
            className={`bg-yellow-light mt-3 rounded-3xl py-7 text-base sm:pl-6  ${montserrat.className}`}
          >
            Fill out a questionnaire about your training & nutrition needs and
            preferences.
          </p>
        </div>
        <div
          className={`w-full max-w-96 rounded-3xl bg-primary pb-5 pl-7 pr-11 pt-9 text-yellow`}
        >
          <div className="mb-8 flex justify-between ">
            <Image
              src="/icons/bubble.svg"
              width={48}
              height={48}
              alt="bubble"
            />
            <p>02</p>
          </div>
          <h3 className="text-4xl font-semibold sm:text-6xl">Leaning</h3>
          <p
            className={`mt-3 rounded-3xl py-7  text-base  ${montserrat.className}`}
          >
            As you begin to work out, the system learns alongside your
            progression.
          </p>
        </div>
        <div
          className={`w-full max-w-96 rounded-3xl bg-primary pb-5 pl-7 pr-11 pt-9 text-yellow`}
        >
          <div className="mb-8 flex justify-between ">
            <Image
              src="/icons/dumbbell-green.svg"
              width={48}
              height={48}
              alt="dumbbell"
              className="text-yellow-dark!important"
            />
            <p>03</p>
          </div>
          <h3 className="text-4xl font-semibold sm:text-6xl">Evolution</h3>
          <p
            className={` mt-3 rounded-3xl py-7  text-base  ${montserrat.className}`}
          >
            As you begin to work out, the system learns alongside your
            progression.
          </p>
        </div>
      </div>
    </>
  );
}

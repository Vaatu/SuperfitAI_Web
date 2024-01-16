import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <div className="bg-black">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-7 py-20">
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
        <h3 className="mt-9 text-center text-3xl font-bold text-white md:text-4xl lg:text-5xl">
          Coaching. Supple. AI-powered.
        </h3>
        <p className="mt-6 max-w-[41rem] text-center text-sm text-[#888]">
          SuperFit AI-powered fitness application analyzes users&apos; data and
          provides personalized workout plans and nutrition recommendations
          tailored to their specific needs and fitness level.
        </p>
        <div className="mb-28 mt-10 flex gap-3">
          <p className="rounded-3xl bg-white px-2 py-1 text-sm">👀 Insights</p>
          <p className="rounded-3xl bg-white px-2 py-1 text-sm">👋 Contact</p>
        </div>
        <div className="flex w-full flex-wrap items-center justify-center gap-3 md:justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/logos/logo-white.svg"
              alt="SuperFit Logo"
              width={72}
              height={74}
            />
            <div>
              <Image
                src="/logos/name.svg"
                alt="name logo"
                width={133}
                height={26}
              />
              <p className="text-sm text-[#CBD2DD]">
                SuperFit Ai © 2024. All rights reserved.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Button variant="link" className="text-white">
              Privacy Policy
            </Button>
            <Button variant="link" className="text-white">
              Terms of Service
            </Button>
            <div className="flex min-w-32 gap-2">
              <a href="/">
                <Image
                  src="/icons/facebook.svg"
                  alt="facebook logo"
                  width={39}
                  height={39}
                />
              </a>
              <a href="/">
                <Image
                  src="/icons/linkedIn.svg"
                  alt="linkedin logo"
                  width={39}
                  height={39}
                />
              </a>
              <a href="/">
                <Image
                  src="/icons/twitter.svg"
                  alt="twitter logo"
                  width={39}
                  height={39}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

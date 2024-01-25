"use client";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useSession } from "next-auth/react";
import Image from "next/image";

const options = [
  {
    name: "1 Month",
    price: 199.9,
    frequency: "per month",
  },
  {
    name: "3 Months",
    price: 499.9,
    frequency: "billed every 3 months",
    badge: {
      text: "Most Popular",
      color: "text-white",
      bg: "bg-primary",
    },
  },
  {
    name: "1 Year",
    price: 1599.99,
    frequency: "billed annually",
    badge: {
      text: "Best offer",
      color: "text-primary",
      bg: "bg-yellow",
    },
  },
];
export default function Pricing({ atLanding = true }) {
  const { data: session } = useSession();

  return (
    <div
      className={`flex flex-col items-center px-3 sm:px-9 ${
        atLanding
          ? "rounded-3xl bg-[#111819] bg-yellow-to-dark bg-cover py-20"
          : "py-12"
      }`}
    >
      {!atLanding && (
        <Image src="/icons/award.svg" alt="award" width={64} height={71} />
      )}
      <p
        className={`mb-3 bg-yellow px-3 text-xs font-extrabold sm:text-base ${
          atLanding ? "rounded-xl" : "mt-4 rounded-md"
        }`}
      >
        PRO
      </p>
      <p className="mb-2 font-bold text-white sm:text-lg md:text-xl">
        {atLanding ? "Pricing" : "Upgrade to Premium"}
      </p>
      <p className="mb-9 text-center text-2xl font-bold leading-normal text-white sm:text-3xl md:text-4xl lg:text-5xl">
        {session?.user?.isSubscribed
          ? "Thanks for your purchase"
          : "Experience uniquely immersive AI-Powered personal training"}
      </p>

      {!!!session?.user?.isSubscribed || atLanding ? (
        <>
          <RadioGroup
            defaultValue={options[1].name}
            className="w-full max-w-[62rem] rounded-sm border-2 border-yellow bg-white"
          >
            {options.map((option) => (
              <div
                key={option.name}
                className="flex flex-col  justify-between border-b-2 border-gray-200 py-4 pl-4 pr-8 last:border-none md:flex-row"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem
                    value={option.name}
                    id={option.name}
                    className="h-6 w-6 border-none bg-[#DFDFDF] aria-checked:bg-yellow"
                  />
                  <Label
                    htmlFor={option.name}
                    className="font-extrabold sm:text-lg"
                  >
                    {option.name}
                    {option.badge && (
                      <span
                        className={`ml-4 rounded-md px-2 py-1 text-xs ${option.badge.bg} ${option.badge.color}`}
                      >
                        {option.badge.text}
                      </span>
                    )}
                  </Label>
                </div>
                <div>
                  <div className="flex items-center justify-end">
                    <p className="text-end font-normal text-gray-500 sm:text-2xl">
                      EGP
                    </p>
                    <p className="text-end text-2xl font-extrabold  text-[#37352F] sm:text-4xl">
                      {option.price}
                    </p>
                  </div>
                  <p className="text-end text-sm font-normal text-gray-500 sm:text-base">
                    {option.frequency === "billed annually" && (
                      <span className="mr-3 rounded bg-[#189726]/[.13] px-2 py-1 text-[10px] font-semibold text-[#189726] sm:text-xs">
                        Save 17%
                      </span>
                    )}
                    {option.frequency}
                  </p>
                </div>
              </div>
            ))}
          </RadioGroup>
          <p className="my-8 text-center text-white">
            Unlock your training potential with a two week risk-free trial
          </p>
        </>
      ) : (
        <p className="mb-12 px-2 text-center text-white sm:max-w-[65rem] sm:px-10 sm:text-justify sm:text-lg sm:[text-align-last:center]">
          Thank you for your purchase! We are delighted to inform you that your
          account has been successfully upgraded to our premium membership. This
          upgrade will unlock a multitude of exclusive features and services
          tailored to enhance your experience with us.
        </p>
      )}

      {atLanding ? (
        <Link href="/subscribe">
          <Button>Get Started</Button>
        </Link>
      ) : session?.user?.isSubscribed ? (
        <Link href="/">
          <Button>Back Home</Button>
        </Link>
      ) : (
        <Button>Subscribe</Button>
      )}
    </div>
  );
}

"use client";
import { useState, useEffect } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";

type Plan = {
  plan_id: number;
  plan_name: string;
  plan_description: string;
  price: number;
  currency: string;
};

function PricingSkeleton() {
  return (
    <>
      <div className="flex flex-col items-center px-3 py-12 sm:px-9">
        <p className="mb-3 mt-4 rounded-md bg-yellow px-3 text-xs font-extrabold sm:text-base">
          PRO
        </p>
        <p className="mb-2 font-bold text-white sm:text-lg md:text-xl">
          Upgrade to Premium
        </p>
        <Skeleton className="mt-4 h-7 w-[70%]" />

        <div className="flex w-full flex-col items-center space-y-5 py-14">
          <Skeleton className="h-12 w-[70%] rounded-xl" />
          <div className="flex w-full flex-col items-center space-y-4">
            <Skeleton className="h-7 w-[70%]" />
            <Skeleton className="h-7 w-[70%]" />
          </div>
        </div>
      </div>
    </>
  );
}

export default function Pricing({ atLanding = true }) {
  const { data: session, update } = useSession();
  const [loading, setLoading] = useState(true);
  const [plans, setPlans] = useState<Plan[]>([]);
  const searchParams = useSearchParams();
  const country_code =
    Intl.DateTimeFormat().resolvedOptions().timeZone === "Africa/Cairo"
      ? "EG"
      : "US";

  useEffect(() => {
    if (
      searchParams.get("status") === "success" &&
      session?.user &&
      !session?.user?.isSubscribed
    ) {
      update({ done: true });
      setLoading(false);
    } else {
      fetch(
        `https://admin.superfitai.com/api/payment/get-plans/${country_code}`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      )
        .then((res) => res.json())
        .then((data: { plans: Plan[] }) => {
          setPlans(data.plans);
          setLoading(false);
        });
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const plan_id = formData.get("pricing") as string;
    console.log(plan_id);
    fetch("https://admin.superfitai.com/api/payment/payment/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session?.user?.accessToken}`,
      },
      body: JSON.stringify({
        plan_id,
        country_code,
        success_url: `${window.location.href}/?status=success`,
        cancel_url: `${window.location.href}/?status=cancel`,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        window.location.assign(data.session_url);
      });
  };

  if (loading) return <PricingSkeleton />;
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
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-[62rem] flex-col items-center"
      >
        {!!!session?.user?.isSubscribed || atLanding ? (
          <>
            {plans.length > 0 && (
              <RadioGroup
                defaultValue={plans[0].plan_id.toString()}
                className="w-full  rounded-sm border-2 border-yellow bg-white"
                name="pricing"
              >
                {plans.map((plan) => (
                  <div
                    key={plan.plan_id}
                    className="flex flex-col  justify-between border-b-2 border-gray-200 py-4 pl-4 pr-8 last:border-none md:flex-row"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem
                        value={plan.plan_id.toString()}
                        id={plan.plan_id.toString()}
                        className="h-6 w-6 border-none bg-[#DFDFDF] aria-checked:bg-yellow"
                      />
                      <Label
                        htmlFor={plan.plan_name}
                        className="font-extrabold sm:text-lg"
                      >
                        {plan.plan_name}
                        {/*option.badge && (
                        <span
                          className={`ml-4 rounded-md px-2 py-1 text-xs ${option.badge.bg} ${option.badge.color}`}
                        >
                          {option.badge.text}
                        </span>
                      )*/}
                      </Label>
                    </div>
                    <div>
                      <div className="flex items-center justify-end">
                        <p className="text-end font-normal text-gray-500 sm:text-2xl">
                          {plan.currency}
                        </p>
                        <p className="text-end text-2xl font-extrabold  text-[#37352F] sm:text-4xl">
                          {plan.price}
                        </p>
                      </div>
                      <p className="text-end text-sm font-normal text-gray-500 sm:text-base">
                        {/*option.frequency === "billed annually" && (
                        <span className="mr-3 rounded bg-[#189726]/[.13] px-2 py-1 text-[10px] font-semibold text-[#189726] sm:text-xs">
                          Save 17%
                        </span>
                      )*/}
                        {plan.plan_description}
                      </p>
                    </div>
                  </div>
                ))}
              </RadioGroup>
            )}

            <p className="my-8 text-center text-white">
              Unlock your training potential with a two week risk-free trial
            </p>
          </>
        ) : (
          <p className="mb-12 px-2 text-center text-white sm:max-w-[65rem] sm:px-10 sm:text-justify sm:text-lg sm:[text-align-last:center]">
            Thank you for your purchase! We are delighted to inform you that
            your account has been successfully upgraded to our premium
            membership. This upgrade will unlock a multitude of exclusive
            features and services tailored to enhance your experience with us.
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
      </form>
    </div>
  );
}

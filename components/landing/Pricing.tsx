import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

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
export default function Pricing() {
  return (
    <div className="flex flex-col items-center rounded-3xl bg-[#111819] bg-yellow-to-dark px-9 py-20">
      <p className="mb-3 rounded-xl bg-yellow px-3 font-extrabold">PRO</p>
      <p className="text-lg font-bold text-white md:text-xl">Pricing</p>
      <p className="mb-9 text-center text-3xl font-bold leading-normal text-white md:text-4xl lg:text-5xl">
        Experience uniquely immersive AI-Powered personal training
      </p>

      <RadioGroup
        defaultValue={options[1].name}
        className="w-full max-w-[62rem] rounded-sm border-2 border-yellow bg-white"
      >
        {options.map((option) => (
          <div
            key={option.name}
            className="flex flex-col border-b-2 border-gray-200 py-4 pl-4 pr-8 last:border-none md:flex-row md:justify-between"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem
                value={option.name}
                id={option.name}
                className="h-6 w-6 border-none bg-[#DFDFDF] aria-checked:bg-yellow"
              />
              <Label htmlFor={option.name} className="text-lg font-extrabold">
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
                <p className="text-end text-2xl font-normal text-gray-500">
                  EGP
                </p>
                <p className="text-end text-4xl  font-extrabold text-[#37352F]">
                  {option.price}
                </p>
              </div>
              <p className="text-end font-normal text-gray-500">
                {option.frequency === "billed annually" && (
                  <span className="mr-3 rounded bg-[#189726]/[.13] px-2 py-1 text-xs font-semibold text-[#189726]">
                    Save 17%
                  </span>
                )}
                {option.frequency}
              </p>
            </div>
          </div>
        ))}
      </RadioGroup>

      <p className="my-8 text-white">
        Unlock your training potential with a two week risk-free trial
      </p>

      <Button>Get Started</Button>
    </div>
  );
}

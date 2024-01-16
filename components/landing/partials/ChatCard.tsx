import Image from "next/image";
const chatTip =
  "after:absolute after:bottom-0 sm:after:left-[90%] after:left-[84%] after:rounded-br-md sm:after:border-l-[20px] sm:after:border-t-[25px] after:border-l-[20px] after:border-t-[20px] after:border-l-[#0F2D31] after:border-t-transparent after:content-['']";

const chatTipLift =
  "after:absolute after:bottom-0  after:right-[95%] after:rounded-bl-md after:border-r-[20px] after:border-t-[25px] after:border-r-white after:border-t-transparent after:content-[''] ";
//<div className="w-[77px] h-[77px]"></div>
export default function ChatCard() {
  return (
    <div className="flex flex-col gap-5 rounded-3xl bg-white ">
      <div className="absolute -top-5 left-5 flex h-[77px] w-[77px] items-center justify-center rounded-full bg-[#BBFB02] text-3xl">
        🔥
      </div>
      <div className=" -mt-[4rem] box-border flex h-[64px] w-[64px] items-center justify-center self-center  rounded-full bg-primary">
        <Image src="/logos/logo-yellow.svg" alt="logo" width={35} height={35} />
      </div>
      <p
        className={`relative left-8 inline-block w-fit self-end rounded-xl bg-primary px-3 py-3 text-xs text-white sm:px-6 sm:py-4 sm:text-base ${chatTip}`}
      >
        👍Like
      </p>
      <div className="flex items-center gap-2">
        <div className="-ml-5 box-border flex h-[48px] w-[48px] items-center justify-center rounded-full bg-primary">
          <Image
            src="/logos/logo-yellow.svg"
            alt="logo"
            width={24}
            height={24}
          />
        </div>
        <div>
          <p className="font-[#191614] text-xs font-medium">SuperFit Coach</p>
          <p
            className={`relative inline-block max-w-64 rounded-xl bg-white py-4 pl-3 text-xs font-medium text-[#171513] shadow-md sm:text-sm ${chatTipLift}`}
          >
            How challenging was your first workout?
          </p>
        </div>
      </div>
      <p
        className={`relative left-9 inline-block w-fit self-end  rounded-xl bg-primary px-3 py-3 text-xs text-white sm:px-8 sm:py-4 sm:text-base ${chatTip}`}
      >
        Sweatly!
      </p>
      <div className="absolute -bottom-5 left-5 flex h-[77px] w-[77px] items-center justify-center rounded-full bg-yellow-gradient text-3xl">
        💪🏼
      </div>
      <div className="absolute -bottom-5 right-5 flex h-[77px] w-[77px] items-center justify-center rounded-full bg-yellow-gradient text-3xl">
        🏋‍
      </div>
    </div>
  );
}

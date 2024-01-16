import Image from "next/image";

export default function CaloriesCard() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-3">
        <Image
          src="/icons/flame2.svg"
          alt="clock"
          width={60}
          height={60}
          color="#0F2D31"
        />
        <p className="text-4xl font-bold text-primary sm:text-6xl">2234</p>
      </div>
      <p className="text-sm font-bold sm:text-lg">
        Target Core, Leg, Chest, Biceps
      </p>
      <ul className="grid w-full grid-cols-3">
        <li className="flex flex-col items-center gap-2">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary">
            <Image
              src="/icons/dumbbell.svg"
              alt="clock"
              width={45}
              height={45}
            />
          </div>
          <p className="text-xs font-semibold sm:text-sm">10 exercises</p>
        </li>
        <li className="flex flex-col items-center gap-2">
          <div className="flex  h-14 w-14 items-center justify-center rounded-full bg-primary">
            <Image src="/icons/clock.svg" alt="clock" width={29} height={29} />
          </div>
          <p className="text-xs font-semibold sm:text-sm">30 Sets</p>
        </li>
        <li className="flex flex-col items-center gap-2">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary">
            <Image src="/icons/flame.svg" alt="clock" width={19} height={24} />
          </div>
          <p className="text-xs font-semibold sm:text-sm">438 Kcal</p>
        </li>
      </ul>
      <p className="pt-3 text-xs font-semibold sm:text-sm">Calories Left</p>
    </div>
  );
}

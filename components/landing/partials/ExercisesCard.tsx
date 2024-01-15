import Image from "next/image";

const exercises = [
  {
    title: "Jumping Jax",
    image: "/exercises/ex-1.jpg",
    sets: "3x30,30,30",
  },
  {
    title: "Burpees",
    image: "/exercises/ex-2.jpg",
    sets: "3x30,30,30",
  },
  {
    title: "Deadlift Standards",
    image: "/exercises/ex-3.jpg",
    sets: "3x30,30,30",
  },
];

export default function ExercisesCard() {
  return (
    <div className="rounded-3xl bg-[#D6DFE2] px-7 py-7">
      <div className="flex items-center justify-between gap-10">
        <p className="text-lg font-bold">Today’s Exercises</p>
        <div className="rounded-br-3xl rounded-tl-3xl bg-primary px-2 py-4 text-yellow">
          <p className="text-sm font-semibold">Start Workout</p>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-2">
        {exercises.map((exercise, i) => (
          <div key={i}>
            <div className="flex items-center justify-between rounded-3xl bg-white px-3 py-2">
              <div className="flex">
                <Image
                  src={exercise.image}
                  alt="Exercises"
                  width={40}
                  height={40}
                />
                <div className="pl-4">
                  <p className="text-sm font-bold">{exercise.title}</p>
                  <p className="text-[13px] text-[#7B7B7B]">{exercise.sets}</p>
                </div>
              </div>
              <div>
                <Image
                  src="/icons/exercise.svg"
                  alt="Arrow Right"
                  width={24}
                  height={24}
                  sizes="24px"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

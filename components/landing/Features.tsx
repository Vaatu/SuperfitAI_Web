import ExercisesCard from "@/components/landing/partials/ExercisesCard";
import CaloriesCard from "./partials/CaloriesCard";
import ChatCard from "@/components/landing/partials/ChatCard";

const features = [
  {
    title: "Setting and Achieving Your Desired Results",
    description:
      "SuperFit Ai Coach will assess your fitness level and personalize the workouts to suit your current abilities.",
    image: "/images/feature1.png",
    card: <ExercisesCard />,
  },
  {
    title: "Ai Calorie Tracking Hacks for Success",
    description:
      "AI calorie counter eliminates manual logging. Simply speak your meals and our app will log calories, and nutrition info, and provide diet.",
    image: "/images/feature2.png",
    card: <CaloriesCard />,
  },
  {
    title: "A.I. Training & Nutrition Coach Adapting to You",
    description:
      "SuperFit Ai Coach algorithms will understand and analyze your workout history and adapt the exercise routine to fit your changing needs and goals.",
    image: "/images/feature2.png",
    card: <ChatCard />,
  },
];

export default function Features() {
  return (
    <>
      <div className="my-32 text-center text-4xl font-extrabold text-primary md:text-5xl lg:text-6xl ">
        <h2>Boost your productivity.</h2>
        <h2>Start using our app today</h2>
      </div>
      <div className="flex flex-col gap-32 ">
        {features.map((feature, i) => (
          <div
            key={i}
            className={`flex  flex-col-reverse items-center gap-8  text-center lg:justify-between lg:gap-0 lg:text-start ${i == 1 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
          >
            <div className="relative flex h-[18.75rem] w-[18.75rem] flex-col items-center justify-center bg-yellow-card bg-cover px-9 py-16 sm:h-[27rem] sm:w-[27rem] ">
              {feature.card}
            </div>

            <div className="flex flex-col items-center justify-center gap-6 lg:items-start">
              <h3 className="max-w-[34.25rem] text-3xl font-semibold text-primary md:text-4xl lg:text-5xl">
                {feature.title}
              </h3>
              <p className="text-gray max-w-[50ch] text-center lg:text-start">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

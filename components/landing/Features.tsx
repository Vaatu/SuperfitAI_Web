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
      <div className="my-32 text-center text-6xl font-extrabold text-primary">
        <h2>Boost your productivity.</h2>
        <h2>Start using our app today</h2>
      </div>
      <div className="flex flex-col gap-32 ">
        {features.map((feature, i) => (
          <div key={i} className="flex flex-col md:flex-row md:justify-between">
            {i % 2 != 0 && (
              <div className="relative flex h-[27.813rem] w-[27.813rem] flex-col items-center justify-center bg-yellow-card bg-cover px-9 py-16 ">
                {feature.card}
              </div>
            )}
            <div className="flex flex-col justify-center gap-6">
              <h3 className="max-w-[34.25rem] text-5xl font-semibold text-primary">
                {feature.title}
              </h3>
              <p className="text-gray max-w-[50ch]">{feature.description}</p>
            </div>
            {i % 2 == 0 && (
              <div className="relative flex h-[27.813rem] w-[27.813rem] flex-col items-center justify-center bg-yellow-card bg-cover px-9 py-16 ">
                {feature.card}
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

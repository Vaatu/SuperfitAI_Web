import RatingCard from "@/components/landing/partials/RatingCard";

const ratings = [
  {
    starsColor: "#BEFB00",
    bg: "bg-black",
    text: "I've been using this SuperFit AI mobile application for months now and it's incredible! The personalized workout plans and nutritional guidance have helped me achieve my fitness goals faster than I ever thought possible.",
    textColor: "text-white",
    name: "Stephen A.",
  },
  {
    starsColor: "white",
    bg: "bg-[#935DFA]",
    text: "As someone who struggles with sticking to a routine, this fitness AI app has been a game-changer. The smart reminders and personalized recommendations have helped me develop healthy habits and stay consistent with my workouts.",
    textColor: "text-white",
    name: "Stephen A.",
  },
  {
    starsColor: "#935DFA",
    bg: "bg-[#F2F2F2]",
    text: "I appreciate how this SuperFit AI app understands my body's limitations and adapts the workouts accordingly. It prevents me from overexerting myself and helps prevent injuries, which is quite impressive.",
    textColor: "text-[#888]",
    name: "Stephen A.",
  },
  {
    starsColor: "#935DFA",
    bg: "bg-[#F2F2F2]",
    text: "With SuperFit AI app, I feel like I have a personal trainer right in my pocket! The real-time feedback and instruction during workouts have improved my form and overall performance.",
    textColor: "text-[#888]",
    name: "Stephen A.",
  },
  {
    starsColor: "#0F2D31",
    bg: "bg-yellow",
    text: "SuperFit app has transformed my fitness journey!,Finally, This Fitness AI app has revolutionized the way I work out. The variety of exercise options, tailored to my preferences and fitness level, keeps me engaged and excited to try new things.",
    textColor: "text-primary",
    name: "Stephen A.",
  },
];

export default function Ratings() {
  return (
    <>
      <div className="my-32 text-center">
        <p className="text-xl font-bold text-gray-400">Rating & Reviews</p>
        <h2 className="text-4xl font-extrabold text-primary md:text-5xl lg:text-6xl">
          Trusted by people
        </h2>
      </div>
      <div className="mb-32 flex flex-wrap justify-center gap-5">
        {ratings.map((rating, i) => (
          <RatingCard key={i} {...rating} />
        ))}
      </div>
    </>
  );
}

import Star from "@/components/partials/Star";

type RatingCardProps = {
  starsColor: string;
  bg: string;
  text: string;
  textColor: string;
  name: string;
};

export default function RatingCard({
  starsColor,
  bg,
  text,
  textColor,
  name,
}: RatingCardProps) {
  return (
    <div className={`max-w-80 rounded-3xl px-5 py-5 ${bg}`}>
      <div className="flex">
        {Array(5)
          .fill(0)
          .map((_, i) => (
            <Star key={i} color={starsColor} />
          ))}
      </div>
      <p className={`mt-2 ${textColor}`}>{text}</p>
      <p className={`mt-9 ${textColor}`}>{name}</p>
    </div>
  );
}

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
const questions = [
  {
    question: "How Does SuperFit Ai Work?",
    answer:
      "SuperFit Ai uses a combination of machine learning and computer vision to analyze your body and recommend the best fitting clothes for you.",
  },
  {
    question: "What If I Don't Like The Workouts?",
    answer:
      "SuperFit Ai uses a combination of machine learning and computer vision to analyze your body and recommend the best fitting clothes for you.",
  },
  {
    question: "How can I replace exercises in my training plan?",
    answer:
      "SuperFit Ai uses a combination of machine learning and computer vision to analyze your body and recommend the best fitting clothes for you.",
  },
  {
    question: "Can I try the app first?",
    answer:
      "SuperFit Ai uses a combination of machine learning and computer vision to analyze your body and recommend the best fitting clothes for you.",
  },
  {
    question: "How can I change my training plan?",
    answer:
      "SuperFit Ai uses a combination of machine learning and computer vision to analyze your body and recommend the best fitting clothes for you.",
  },
];

export default function FAQ() {
  return (
    <div className="my-36 flex items-center ">
      <div className="w-1/2">
        <p className=" max-w-80 text-6xl font-extrabold">How can we help?</p>
      </div>
      <Accordion type="single" collapsible className="w-1/2">
        {questions.map(({ question, answer }) => (
          <AccordionItem value={question} key={question}>
            <AccordionTrigger className="py-9 text-xl font-semibold">
              {question}
            </AccordionTrigger>
            <AccordionContent>{answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

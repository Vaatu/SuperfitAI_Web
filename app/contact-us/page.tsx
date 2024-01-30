import ContactForm from "./ContactForm";
import FAQ from "@/components/landing/FAQ";
import Nav from "@/components/ui/Nav";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl rounded-3xl px-5 sm:px-6">
      <Nav />
      <div>
        <h1 className="mt-6 text-center text-5xl font-bold">Contact Us</h1>
        <p className="mt-3 text-center text-gray-700">
          We are here to help and answer any question you might have. We look
          forward to hearing from you.
        </p>
      </div>
      <ContactForm />

      <FAQ />
    </div>
  );
}

import Nav from "@/components/ui/Nav";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/landing/FAQ";

export default function Page() {
  return (
    <div>
      <div className="rounded-3xl bg-[#111819] bg-yellow-to-dark bg-cover">
        <div className="mx-auto max-w-7xl px-2 sm:px-6">
          <Nav />
          <Pricing atLanding={false} />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-2 sm:px-6">
        <FAQ />
      </div>
    </div>
  );
}

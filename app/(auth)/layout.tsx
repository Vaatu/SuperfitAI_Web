import Image from "next/image";
import Nav from "@/components/ui/Nav";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-center rounded-3xl px-4 sm:px-6">
      <Nav />
      <Image
        src="/logos/logo-dark.svg"
        alt="Superfit Logo"
        width={76}
        height={78}
        className="mb-9 mt-10"
      />
      <div className="flex w-full max-w-[25.25rem] flex-col items-center">
        {children}
      </div>
    </div>
  );
}

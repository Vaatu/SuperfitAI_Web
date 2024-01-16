import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { ArrowRight } from "lucide-react";

export default function Nav() {
  return (
    <nav className="sticky z-10 mx-auto flex w-full max-w-7xl items-center justify-between pt-8 ">
      <Image
        src="/logos/logo-dark.svg"
        alt="Superfit Logo"
        width={76}
        height={78}
        className="hidden sm:block"
      />
      <Image
        src="/logos/logo-dark.svg"
        alt="Superfit Logo"
        width={45}
        height={46}
        className="block sm:hidden"
      />
      <Sheet>
        <SheetTrigger asChild className="block sm:hidden">
          <Menu size={24} />
        </SheetTrigger>
        <SheetContent className="pt-12">
          <a
            href="/"
            className="flex w-full items-center justify-between py-3 font-bold "
          >
            Login
            <ArrowRight size={16} />
          </a>
          <a
            href="/"
            className="flex w-full items-center justify-between py-3 font-bold"
          >
            Contact us
            <ArrowRight size={16} />
          </a>
        </SheetContent>
      </Sheet>
      <div className="hidden gap-3 sm:flex">
        <Button>Join our beta</Button>
        <DropdownMenu>
          <DropdownMenuTrigger className="rounded-xl bg-[#E7E7E7] px-6 py-4 text-sm font-semibold lg:bg-white">
            Menu <span className="font-extrabold">:</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="min-w-40">
            <DropdownMenuItem>
              <a
                href="/"
                className="flex w-full items-center justify-between  hover:underline"
              >
                Login
                <ArrowRight size={16} />
              </a>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <a
                href="/"
                className="flex w-full items-center justify-between  hover:underline"
              >
                Contact us
                <ArrowRight size={16} />
              </a>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
}

// rounded-xl bg-yellow px-6 py-4 font-semibold

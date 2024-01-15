import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dot } from "lucide-react";

export default function Nav() {
  return (
    <nav className="sticky z-10 mx-auto flex w-full max-w-7xl items-center justify-between pt-8 ">
      <Image
        src="/logos/logo-dark.svg"
        alt="Superfit Logo"
        width={76}
        height={78}
      />
      <div className="flex gap-3">
        <Button>Join our beta</Button>
        <DropdownMenu>
          <DropdownMenuTrigger className="rounded-xl bg-[#E7E7E7] px-6 py-4 text-sm font-semibold lg:bg-white">
            Menu <span className="font-extrabold">:</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>
              <Button variant="link">Login</Button>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Button variant="link">Contact us</Button>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
}

// rounded-xl bg-yellow px-6 py-4 font-semibold

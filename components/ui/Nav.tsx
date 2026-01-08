"use client";

import Image from "next/image";
import Link from "next/link";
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
import { Crown } from "lucide-react";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { signOut } from "next-auth/react";

export default function Nav() {
  const pathname = usePathname();
  const isRoot = pathname === "/";
  const isSubscribe = pathname === "/subscribe";
  const { data: session } = useSession();
  const handleLogout = () => {
    signOut({ callbackUrl: "/" });
  };

  return (
    <nav
      className={`sticky z-10 mx-auto flex w-full max-w-7xl items-center px-3 pt-8 md:px-0 ${
        isRoot || isSubscribe ? "justify-between" : "justify-end"
      }`}
    >
      {(isRoot || isSubscribe) && (
        <>
          <Link href="/">
            <Image
              src={isRoot ? "/logos/logo-dark.svg" : "/logos/logo-yellow.svg"}
              alt="Superfit Logo"
              width={76}
              height={78}
              className="hidden sm:block"
            />
            <Image
              src={isRoot ? "/logos/logo-dark.svg" : "/logos/logo-yellow.svg"}
              alt="Superfit Logo"
              width={45}
              height={46}
              className="block sm:hidden"
            />
          </Link>
        </>
      )}
      <Sheet>
        <SheetTrigger asChild className="block sm:hidden">
          <Menu size={24} color={isSubscribe ? "white" : undefined} />
        </SheetTrigger>
        <SheetContent className="pt-12 ">
          {session ? (
            <>
              {session?.user && (
                <>
                  <div className="flex items-center gap-3 pb-2">
                    <div className="relative">
                      {session.user.isSubscribed && (
                        <Crown
                          size={17}
                          className="absolute -left-1 -top-1 -rotate-45 text-black"
                        />
                      )}
                      <Image
                        src="/avatar.png"
                        alt="Profile picture"
                        width={40}
                        height={40}
                        className="rounded-full bg-[#DBD1FC]"
                      />
                      {session.user.isSubscribed && (
                        <span className="absolute -bottom-1 left-6 rounded-md bg-yellow px-1 text-[0.5rem] font-extrabold">
                          PRO
                        </span>
                      )}
                    </div>

                    <span>{session.user.name}</span>
                  </div>
                  <Button
                    onClick={handleLogout}
                    variant="link"
                    className="flex w-full items-center justify-between py-3 text-base font-bold text-black hover:no-underline"
                  >
                    Logout
                    <ArrowRight size={16} />
                  </Button>
                </>
              )}
            </>
          ) : (
            <Link
              href="/login"
              className="flex w-full items-center justify-between py-3 font-bold"
            >
              Login
              <ArrowRight size={16} />
            </Link>
          )}
          {session && !session.user?.isSubscribed && (
            <Link
              href="/subscribe"
              className="flex w-full items-center justify-between py-3 font-bold"
            >
              Subscribe
              <ArrowRight size={16} />
            </Link>
          )}
          <Link
            href="/contact-us"
            className="flex w-full items-center justify-between py-3 font-bold"
          >
            Contact us
            <ArrowRight size={16} />
          </Link>
        </SheetContent>
      </Sheet>
      <div className="hidden gap-3 sm:flex">
        {/* {!!!session && <Button>Join our beta</Button>} */}
        {session && (
          <DropdownMenu>
            <DropdownMenuTrigger
              className={`flex items-center gap-1 rounded-xl bg-[#E7E7E7]  px-6 text-sm font-semibold
            ${session ? "py-2" : "py-4"}`}
            >
              {session?.user ? (
                <>
                  <div className="relative">
                    {session.user.isSubscribed && (
                      <Crown
                        size={17}
                        className="absolute -left-1 -top-1 -rotate-45 text-black"
                      />
                    )}
                    <Image
                      src="/avatar.png"
                      alt="Profile picture"
                      width={40}
                      height={40}
                      className="rounded-full bg-[#DBD1FC]"
                    />
                    {session.user.isSubscribed && (
                      <span className="absolute -bottom-1 left-7 rounded-md bg-yellow px-1 text-[0.5rem] font-extrabold">
                        PRO
                      </span>
                    )}
                  </div>
                  <span>{session.user.name}</span>
                </>
              ) : (
                null // <>Menu</>
              )}{" "}
              {/* <span className="text-lg font-extrabold">:</span> */}
            </DropdownMenuTrigger>
            <DropdownMenuContent className="min-w-40">
              <DropdownMenuItem asChild>
                {session ? (
                  <Button
                    onClick={handleLogout}
                    variant="link"
                    className="flex w-full cursor-pointer items-center justify-between hover:underline"
                  >
                    Logout
                    <ArrowRight size={16} />
                  </Button>
                ) : (
                  <Link
                    href="/login"
                    className="flex w-full cursor-pointer items-center justify-between hover:underline"
                  >
                    Login
                    <ArrowRight size={16} />
                  </Link>
                )}
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                {session && !session.user?.isSubscribed && (
                  <Link
                    href="/subscribe"
                    className="flex w-full cursor-pointer items-center  justify-between hover:underline"
                  >
                    Subscribe
                    <ArrowRight size={16} />
                  </Link>
                )}
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link
                  href="/contact-us"
                  className="flex w-full cursor-pointer items-center  justify-between hover:underline"
                >
                  Contact us
                  <ArrowRight size={16} />
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        {/* <DropdownMenu>
          <DropdownMenuTrigger
            className={`flex items-center gap-1 rounded-xl bg-[#E7E7E7]  px-6 text-sm font-semibold
          ${session ? "py-2" : "py-4"}`}
          >
            {session?.user ? (
              <>
                <div className="relative">
                  {session.user.isSubscribed && (
                    <Crown
                      size={17}
                      className="absolute -left-1 -top-1 -rotate-45 text-black"
                    />
                  )}
                  <Image
                    src="/avatar.png"
                    alt="Profile picture"
                    width={40}
                    height={40}
                    className="rounded-full bg-[#DBD1FC]"
                  />
                  {session.user.isSubscribed && (
                    <span className="absolute -bottom-1 left-7 rounded-md bg-yellow px-1 text-[0.5rem] font-extrabold">
                      PRO
                    </span>
                  )}
                </div>
                <span>{session.user.name}</span>
              </>
            ) : (
              null // <>Menu</>
            )}{" "}
            <span className="text-lg font-extrabold">:</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="min-w-40">
            <DropdownMenuItem asChild>
              {session ? (
                <Button
                  onClick={handleLogout}
                  variant="link"
                  className="flex w-full cursor-pointer items-center justify-between hover:underline"
                >
                  Logout
                  <ArrowRight size={16} />
                </Button>
              ) : (
                <Link
                  href="/login"
                  className="flex w-full cursor-pointer items-center justify-between hover:underline"
                >
                  Login
                  <ArrowRight size={16} />
                </Link>
              )}
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              {session && !session.user?.isSubscribed && (
                <Link
                  href="/subscribe"
                  className="flex w-full cursor-pointer items-center  justify-between hover:underline"
                >
                  Subscribe
                  <ArrowRight size={16} />
                </Link>
              )}
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link
                href="/contact-us"
                className="flex w-full cursor-pointer items-center  justify-between hover:underline"
              >
                Contact us
                <ArrowRight size={16} />
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu> */}
      </div>
    </nav>
  );
}

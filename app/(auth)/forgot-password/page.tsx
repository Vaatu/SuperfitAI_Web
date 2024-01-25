"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import PinField from "react-pin-field";

const formSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email.",
  }),
});

export default function ForgetPassword() {
  const router = useRouter();
  const [codeView, setCodeView] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    setCodeView(true);
  }

  return (
    <>
      <h1 className="text-4xl font-extrabold">Forgot Password</h1>
      <p className="mb-12 text-center opacity-80">
        Enter your email and we will send a OTP password to your inbox.
      </p>
      {!codeView ? (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="mb-9">
                  <FormControl>
                    <Input placeholder="Email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="full" className="mb-11">
              Reset
            </Button>
          </form>
        </Form>
      ) : (
        <>
          <div className="pin-field-container mb-9">
            <PinField className="pin-field" />
          </div>
          <Button
            type="submit"
            size="full"
            className="mb-11"
            onClick={() => router.push("/new-password")}
          >
            Verify
          </Button>
        </>
      )}
    </>
  );
}

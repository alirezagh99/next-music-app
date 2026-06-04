"use client";

import { auth } from "@/lib/mutations";
import { Button, Input } from "@chakra-ui/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export const AuthForm = ({ mode }: { mode: "signin" | "signup" }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setIsLoading(true);

    await auth(mode, { email, password });
    setIsLoading(false);
    router.push("/");
  };

  return (
    <div className="h-screen w-screen bg-black text-white">
      <div className="flex justify-center items-center h-25 border-b! border-white!">
        <Image src={"/logo.svg"} height={60} width={120} alt="logo" />
      </div>
      <div className="flex justify-center items-center h-[calc(100vh-100px)]">
        <div className="p-12.5 bg-gray-900 rounded-md">
          <form onSubmit={handleSubmit}>
            <Input
              placeholder="email"
              type="email"
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              placeholder={"password"}
              type="password"
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button
              type="submit"
              className="bg-green-500! hover:bg-green-400! text-white!"
              loading={isLoading}
            >
              {mode}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

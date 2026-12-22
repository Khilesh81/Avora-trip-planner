"use client";
import React, { useContext, useEffect, useState } from "react";
import Header from "./_components/Header";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useUser } from "@clerk/nextjs";
import { UserdetailContext } from "@/context/UserDetailContext";

type ProviderProps = {
  children: React.ReactNode;
};

const Provider = ({ children }: ProviderProps) => {
  const CreateUser = useMutation(api.user.CreateNewUser);

  const { user } = useUser();

  const [userDetail, setUserDetail] = useState<any>();

  useEffect(() => {
    user && CreateNewUser();
  }, [user]);

  const CreateNewUser = async () => {
    if (user) {
      // Save new user data if not exist
      const result = await CreateUser({
        email: user?.primaryEmailAddress?.emailAddress || "",
        name: user?.fullName || "",
        imageUrl: user?.imageUrl,
      });
      setUserDetail(result);
    }
  };

  return (
    <UserdetailContext.Provider value={{ userDetail, setUserDetail }}>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">{children}</main>
      </div>
    </UserdetailContext.Provider>
  );
};

export default Provider;

export const useUserDetail = () => {
  return useContext(UserdetailContext);
}
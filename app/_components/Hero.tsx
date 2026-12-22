"use client";
import { Button } from "@/components/ui/button";
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog";
import { Textarea } from "@/components/ui/textarea";
import { useUser } from "@clerk/nextjs";
import { ArrowDown, Globe2, Send } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

export const suggestions = [
    {
      title: "Create New Trip",
      icon: <Globe2 className="text-blue-400 h-5 w-5" />,
    },
    {
      title: "Inspire me where to go",
      icon: <Globe2 className="text-green-400 h-5 w-5" />,
    },
    {
      title: "Discover Hidden Gems",
      icon: <Globe2 className="text-orange-400 h-5 w-5" />,
    },
    {
      title: "Adventure Destinations",
      icon: <Globe2 className="text-yellow-400 h-5 w-5" />,
    },
  ];

const Hero = () => {
  const { isLoaded, isSignedIn } = useUser();
  const router = useRouter();

  const onSend = () => {
    if (!isLoaded) return;

    if (!isSignedIn) {
      router.push("/sign-in");
      return;
    }

    // Navigate to trip creation page
    router.push("/create-new-trip");
  };

  

  return (
    <div className="mt-24 flex items-center justify-center">
      {/* Contents */}
      <div className="max-w-3xl w-full text-center space-y-6">
        <h1 className="text-xl md:text-5xl font-bold">
          Hey, I'm your personal{" "}
          <span className="text-primary">Trip Planner</span>
        </h1>
        <p className="text-lg">
          Tell me what you want, and I'll handle the rest: Flights, Hotels, Trip
          Planner - all in seconds
        </p>

        {/* Input box  */}
        <div>
          <div className="border rounded-2xl p-4 relative">
            <Textarea
              placeholder="Create a trip for Paris from New York"
              className="h-28 w-full bg-transparent border-none focus-visible:ring-0 shadow-none resize-none"
            />
            <Button
              size={"icon"}
              className="absolute bottom-6 right-6 cursor-pointer"
              onClick={onSend}
              disabled={!isLoaded}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Suggestions list */}
        <div className="flex gap-5 ">
          {suggestions.map((suggestions, index) => (
            <div
              key={index}
              className="flex items-center gap-1.5 border rounded-full p-2 cursor-pointer hover:bg-primary hover:text-white"
            >
              {suggestions.icon}
              <h2 className="text-sm">{suggestions.title}</h2>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center flex-col">
          <h2 className="my-7 mt-14 text-center">
            <div>From winding mountain roads to unforgettable moments.</div>

            <span className="inline-flex items-center gap-1 font-bold text-primary">
              Experience the journey to Manikaran
              <ArrowDown size={18} />
            </span>
          </h2>

          {/* Video section */}
          <HeroVideoDialog
            className="block"
            animationStyle="from-center"
            videoSrc="/videos/Manikaran%20landscape.mp4"
            thumbnailSrc="/Manikaran%20landscape%20image.png"
            thumbnailAlt="Beautiful Manikaran mountain journey"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;

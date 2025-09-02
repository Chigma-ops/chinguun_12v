import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import React, { useState } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {


  return (
    <div className="h-screen w-full bg-gray-950  flex">
      <div className="border w-full h-[60px] bg-purple-900">
        <div className="bg-amber-400 h-[60px] w-[300px] p-1">
        <div className=" w-[60px]  h-[50px]">
          <img src="https://images.seeklogo.com/logo-png/5/2/fedex-logo-png_seeklogo-53457.png" className="size-40%"></img>
        </div>
        <div className="bg-gray-500"></div>
      </div>
      </div>
    </div>
  );
}

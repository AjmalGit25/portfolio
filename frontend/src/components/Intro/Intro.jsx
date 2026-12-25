import React, { useState } from "react";
import "./Intro.css";
import OneTimeTypewriter from "../OneTimeTypewriter";
import Counter from "../Counter";
import Progress from "../Progress";
import "../../App.css";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { GiShutRose } from "react-icons/gi";

export default function Intro({ exit, pageName }) {
  const [welcome, setWelcome] = useState(false);

  setTimeout(() => {
    setWelcome(true);

    return clearTimeout();
  }, 700);

  return (
    <div className={`fixed inset-0 z-60 bg-linear-to-bl from-blue-950 via-black to-blue-950 transition-transform duration-1000 ${exit ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className="w-full h-full flex flex-col justify-between text-blue-500 p-4 sm:p-6">
        {/* Upper Part */}
        <div className="flex items-center justify-between text-[10px] sm:text-base pb-25 sm:pb-36">
          <div className="flex items-center gap-2">
            <p className="text-blue-500 font-semibold font-geist uppercase">Md Ajmal Hussain</p>
            <span className="h-px w-10 bg-linear-to-r from-white to-transparent"></span>
          </div>

          <div className="flex items-center gap-2">
            <p className="text-white/80 font-thin uppercase tracking-widest">Full Stack & AI Enthusiast</p>
            <span className="text-green-500"><GiShutRose /></span>
          </div>
        </div>

        {/* Middle Part: Welcome Typewriter + Social DP + Progress Bar */}
        <div className="flex flex-col justify-between h-full pb-10">
          <div className="flex items-center gap-2 ml-[10%] sm:ml-[30%]">
            <img
              src="./myFavicon.png" alt="Ajmal"
              className="h-12 sm:h-20 aspect-square object-cover bg-linear-to-t from-blue-500 to-black border rounded-full p-0.5 slideLeft"
            />
            {welcome && <OneTimeTypewriter text="Welcome to my Portfolio" speed={20} className={`text-xl sm:text-3xl`} />}
          </div>

          {/* Linkedin */}
          <div className="flex items-center justify-evenly gap-2">
            <div className="flex flex-col items-center gap-2">
              <div className="relative">
                <img src="/profiles/lkdn_dp.jpeg" alt="Ajmal"
                  className="h-12 sm:h-20 aspect-square object-cover border-y-2 border-y-blue-500 border-x-2 border-x-blue-300 rounded-full"
                />
                <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 border-2 border-blue-900">
                  <FaLinkedinIn size={10} className="text-blue-500" />
                </div>
              </div>
              <span className="text-sm text-transparent bg-clip-text bg-linear-to-r from-blue-300 to-blue-600 font-medium">ajmal-hussain92</span>
            </div>

            {/* GitHub */}
            <div className="flex flex-col items-center gap-2">
              <div className="relative">
                <img src="/profiles/github_dp.jpeg" alt="Ajmal"
                  className="h-12 sm:h-20 aspect-square object-cover border-y-2 border-y-blue-500 border-x-2 border-x-blue-300 rounded-full"
                />
                <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 border-2 border-blue-900">
                  <FaGithub size={10} className="text-black" />
                </div>
              </div>
              <span className="text-sm text-transparent bg-clip-text bg-linear-to-r from-blue-300 to-blue-600 font-medium">AjmalGit25</span>
            </div>

            {/* Leetcode */}
            <div className="flex flex-col items-center gap-2">
              <div className="relative">
                <img src="https://assets.leetcode.com/users/AjmalAlgo/avatar_1796394378.png" alt="Ajmal"
                  className="h-12 sm:h-20 aspect-square object-cover border-y-2 border-y-blue-500 border-x-2 border-x-blue-300 rounded-full"
                />
                <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 border-2 border-blue-900">
                  <SiLeetcode size={10} className="text-orange-500" />
                </div>
              </div>
              <span className="text-sm text-transparent bg-clip-text bg-linear-to-r from-blue-300 to-blue-600 font-medium">AjmalAlgo</span>
            </div>
          </div>

          {/* Progress Bar */}
          <Progress />
        </div>

        {/* Bottom Part */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-0 text-[10px] sm:text-base border-t border-blue-500/20 pt-5">
          <div className="flex flex-col gap-1">
            <span className="w-30 sm:w-xs h-0.5 bg-blue-500"></span>
            <span className="text-white/80 uppercase text-[10px] tracking-wider">Welcome back</span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-white/80 uppercase text-[10px] tracking-wider">Progress</span>
            <span className="text-5xl tracking-tighter sm:tracking-normal sm:text-7xl xl:text-9xl uppercase">{pageName}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import React from "react";

function page() {
  return (
    <div>
      <div className="p-3 flex justify-between bg-linear-to-r from-cyan-500 to-zinc-500">
        <div className="flex justify-center pl-4 ">
          <h2 className="font-bold text-2xl text-white">Rashii</h2>
        </div>
        <div className="flex justify-center items-center">
          <ul className="flex space-x-6 pr-4">
            <li className="text-white font-bold hover:text-blue-100 hover:underline">
              <Link href={"/"}>About</Link>
            </li>
            <li className="text-white font-bold hover:text-blue-100 hover:underline">
              <Link href={"/skill"}>Skills</Link>
            </li>
            <li className="text-white font-bold hover:text-blue-100 hover:underline">
              <Link href={"/project"}>Projects</Link>
            </li>
            <li className="text-white font-bold hover:text-blue-100 hover:underline">
              <Link href={"/contact"}>Contact</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="w-full flex justify-center items-center min-h-screen bg-linear-to-r from-cyan-700 to-zinc-600">
        <div className="w-1/2 text-white">
          <h6 className="text-lg font-bold">Welcome to My World</h6>
          <h1 className="text-6xl font-bold">Hi I'm Rashi</h1>
          <h3 className="text-3xl font-bold">Web Developer</h3>
          <p className="mt-5 font-medium">
            I am a passionate Frontend Developer who loves building clean and
            responsive websites. I am always eager to learn new technologies and
            improve my skills.
          </p>
          <div className="mt-3 ">
            <button className="p-1 border-1 font-bold cursor-pointer border-slate-100 bg-linear-to-r from-cyan-400 to-slate-700 mr-3 rounded-sm">
              Hire me
            </button>

            <button className="p-1 border-1 cursor-pointer bg-gray-100 font-bold text-cyan-800 rounded-sm">
              View CV
            </button>
          </div>
        </div>
        <div className=" ">
          <Image
            src={"/Rashi.jpeg"}
            width={350}
            height={350}
            alt="rashi pic"
            className="border-3 border-white object-cover rounded-full"
          />
        </div>
      </div>
      <footer className="bg-linear-to-r from-cyan-500 to-zinc-500 text-white py-4 text-center">
        <p className="text-sm">© 2026 Rashid Khan. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default page;

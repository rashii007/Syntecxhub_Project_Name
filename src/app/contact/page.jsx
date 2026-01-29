"use client";

import React from "react";
import Link from "next/link";

export default function Page() {
  return (
    <div>
      <div className="p-3 flex justify-between bg-linear-to-r from-cyan-500 to-zinc-500">
        <h2 className="font-bold text-2xl text-white pl-4">Rashii</h2>

        <ul className="flex space-x-6 pr-4 items-center">
          <li className="text-white font-bold hover:underline">
            <Link href="/">About</Link>
          </li>
          <li className="text-white font-bold hover:underline">
            <Link href="/skill">Skills</Link>
          </li>
          <li className="text-white font-bold hover:underline">
            <Link href="/project">Projects</Link>
          </li>
          <li className="text-white font-bold hover:underline">
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      </div>

      <div className="min-h-screen bg-linear-to-r from-cyan-700 to-zinc-600 flex items-center justify-center px-4">
        <div className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-2xl shadow-xl p-8 w-full max-w-md">
          <h1 className="text-3xl font-bold text-white text-center mb-6">
            Contact Me
          </h1>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-cyan-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-lg bg-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-cyan-400"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full p-3 rounded-lg bg-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-cyan-400"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-2 rounded-lg font-semibold transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

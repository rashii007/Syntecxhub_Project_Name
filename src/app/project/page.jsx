"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Page() {
  const projects = [
    {
      name: "Portfolio Website",
      desc: "Personal portfolio website using modern technologies.",
      tech: ["Next.js", "Tailwind"],
    },
    {
      name: "Todo App",
      desc: "Task management application.",
      tech: ["Next.js", "Tailwind"],
    },
    {
      name: "Weather App",
      desc: "Live weather forecast using API.",
      tech: ["HTML", "CSS", "JavaScript"],
    },
    {
      name: "Travel Planner",
      desc: "Responsive travel website design.",
      tech: ["HTML", "CSS", "JavaScript"],
    },
    {
      name: "E-Commerce UI",
      desc: "Frontend UI for shopping platform.",
      tech: ["React", "Tailwind"],
    },
    {
      name: "Blog Website",
      desc: "Blog system with modern layout.",
      tech: ["Next.js", "Tailwind"],
    },
  ];

  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.tech.includes(active));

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

      <div className="min-h-screen bg-linear-to-r from-cyan-700 to-zinc-600 py-12">
        <h1 className="text-3xl text-white font-bold text-center mb-6">
          My Projects
        </h1>

        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {[
            "All",
            "Next.js",
            "React",
            "JavaScript",
            "HTML",
            "CSS",
            "Tailwind",
          ].map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={`px-4 py-1 rounded font-semibold transition
                  ${
                    active === item
                      ? "bg-white text-cyan-700"
                      : "bg-cyan-600 text-white hover:bg-cyan-700"
                  }`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 ">
          {filtered.map((project, index) => (
            <div
              key={index}
              className="bg-linear-to-r from-cyan-100 via-blue-200 to-indigo-300 p-6 rounded-lg shadow-md hover:shadow-xl transition duration-300"
            >
              <h3 className="text-xl font-bold mb-2 text-gray-800">
                {project.name}
              </h3>

              <p className="text-gray-600 text-sm mb-3">{project.desc}</p>

              <p className="text-sm text-gray-500 mb-4">
                <span className="font-semibold">Tech:</span>{" "}
                {project.tech.join(", ")}
              </p>

              <button className="bg-cyan-600 text-white px-4 py-1 rounded hover:bg-cyan-700">
                View Project
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

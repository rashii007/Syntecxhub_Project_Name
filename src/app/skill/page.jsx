import Link from "next/link";
import React from "react";

function page() {
  const skills = [
    { name: "HTML", level: "90%" },
    { name: "CSS", level: "90%" },
    { name: "JavaScript", level: "60%" },
    { name: "Next.js", level: "50%" },
    { name: "Tailwind", level: "80%" },
    { name: "React", level: "70%" },
  ];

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

      <div className="w-full pt-10 min-h-screen bg-linear-to-r from-cyan-700 to-zinc-600">
        <h1 className="text-3xl text-white font-bold text-center mb-8">
          My Skills
        </h1>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-linear-to-r from-cyan-100 via-blue-300 to-indigo-200 p-6 rounded-lg shadow-md hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-3 text-gray-700">
                {skill.name}
              </h3>

              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-cyan-600 h-3 rounded-full"
                  style={{ width: skill.level }}
                ></div>
              </div>

              <p className="mt-2 text-sm text-gray-500">
                {skill.level} Proficiency
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default page;

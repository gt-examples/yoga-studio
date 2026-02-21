"use client";

import { useState } from "react";
import { T, Num, Plural } from "gt-next";
import { instructors } from "@/data/instructors";

export default function InstructorsPage() {
  const [search, setSearch] = useState("");

  const filtered = instructors.filter((inst) => {
    const q = search.toLowerCase();
    return (
      inst.name.toLowerCase().includes(q) ||
      inst.specialty.toLowerCase().includes(q) ||
      inst.certifications.some((c) => c.toLowerCase().includes(q))
    );
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <T>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Our Instructors</h1>
        <p className="text-gray-500 mb-8">Meet the experienced teachers who guide your practice.</p>
      </T>

      <div className="mb-8">
        <T>
          <input
            type="text"
            placeholder="Search by name, specialty, or certification..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-96 border border-purple-200 rounded-lg px-4 py-2 text-sm bg-white text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-300"
          />
        </T>
      </div>

      <div className="mb-4 text-sm text-gray-500">
        <T>
          <Plural
            n={filtered.length}
            singular={<><Num>{filtered.length}</Num> instructor found</>}
            plural={<><Num>{filtered.length}</Num> instructors found</>}
          />
        </T>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map((inst) => (
          <div
            key={inst.id}
            className="bg-white rounded-xl border border-purple-100 p-6 flex gap-6 items-start"
          >
            <div
              className="w-20 h-20 rounded-full flex-shrink-0"
              style={{ backgroundColor: inst.color }}
            />
            <div className="flex-1 min-w-0">
              <T>
                <h2 className="text-lg font-semibold text-gray-800 mb-1">{inst.name}</h2>
                <p className="text-sm text-purple-600 mb-2">{inst.specialty}</p>
                <p className="text-sm text-gray-600 mb-3">{inst.bio}</p>
                <p className="text-sm text-gray-500 mb-2">
                  <Num>{inst.yearsExperience}</Num> years of experience
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {inst.certifications.map((cert, i) => (
                    <span key={i} className="text-xs bg-purple-50 text-purple-600 px-2 py-1 rounded-full">
                      {cert}
                    </span>
                  ))}
                </div>
              </T>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

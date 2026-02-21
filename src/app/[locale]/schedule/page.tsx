"use client";

import { useState } from "react";
import Link from "next/link";
import { T, Num, Plural, Branch, DateTime } from "gt-next";
import { yogaClasses, styles, levels, dayNames } from "@/data/classes";
import type { YogaStyle, Level } from "@/data/classes";
import { instructors } from "@/data/instructors";

function getDateForDay(day: number, weekOffset: number): Date {
  const now = new Date();
  const currentDay = now.getDay();
  const diff = day - currentDay + weekOffset * 7;
  const date = new Date(now);
  date.setDate(now.getDate() + diff);
  return date;
}

export default function SchedulePage() {
  const [weekOffset, setWeekOffset] = useState(0);
  const [styleFilter, setStyleFilter] = useState<YogaStyle | "all">("all");
  const [levelFilter, setLevelFilter] = useState<Level | "all">("all");
  const [instructorFilter, setInstructorFilter] = useState<string>("all");

  const filtered = yogaClasses.filter((cls) => {
    if (styleFilter !== "all" && cls.style !== styleFilter) return false;
    if (levelFilter !== "all" && cls.level !== levelFilter) return false;
    if (instructorFilter !== "all" && cls.instructorId !== instructorFilter) return false;
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <T>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Class Schedule</h1>
        <p className="text-gray-500 mb-8">Browse our weekly classes and find the perfect practice for you.</p>
      </T>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        <T>
          <select
            className="border border-purple-200 rounded-lg px-3 py-2 text-sm bg-white text-gray-700"
            value={styleFilter}
            onChange={(e) => setStyleFilter(e.target.value as YogaStyle | "all")}
          >
            <option value="all">All Styles</option>
            <option value="vinyasa">Vinyasa</option>
            <option value="hatha">Hatha</option>
            <option value="yin">Yin</option>
            <option value="hot">Hot</option>
            <option value="restorative">Restorative</option>
          </select>
        </T>
        <T>
          <select
            className="border border-purple-200 rounded-lg px-3 py-2 text-sm bg-white text-gray-700"
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value as Level | "all")}
          >
            <option value="all">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </T>
        <T>
          <select
            className="border border-purple-200 rounded-lg px-3 py-2 text-sm bg-white text-gray-700"
            value={instructorFilter}
            onChange={(e) => setInstructorFilter(e.target.value)}
          >
            <option value="all">All Instructors</option>
            {instructors.map((inst) => (
              <option key={inst.id} value={inst.id}>{inst.name}</option>
            ))}
          </select>
        </T>
      </div>

      {/* Week navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setWeekOffset(weekOffset - 1)}
          className="text-purple-700 hover:text-purple-800 font-medium text-sm px-3 py-1 border border-purple-200 rounded-lg"
        >
          <T>Previous Week</T>
        </button>
        <T>
          <span className="text-sm text-gray-500 font-medium">
            {weekOffset === 0 ? "This Week" : weekOffset === 1 ? "Next Week" : weekOffset === -1 ? "Last Week" : `Week ${weekOffset > 0 ? "+" : ""}${weekOffset}`}
          </span>
        </T>
        <button
          onClick={() => setWeekOffset(weekOffset + 1)}
          className="text-purple-700 hover:text-purple-800 font-medium text-sm px-3 py-1 border border-purple-200 rounded-lg"
        >
          <T>Next Week</T>
        </button>
      </div>

      {/* Results count */}
      <div className="mb-4 text-sm text-gray-500">
        <T>
          <Plural
            n={filtered.length}
            singular={<><Num>{filtered.length}</Num> class found</>}
            plural={<><Num>{filtered.length}</Num> classes found</>}
          />
        </T>
      </div>

      {/* Weekly calendar */}
      <div className="grid grid-cols-1 md:grid-cols-7 gap-2">
        {[0, 1, 2, 3, 4, 5, 6].map((day) => {
          const dayClasses = filtered.filter((c) => c.day === day);
          const date = getDateForDay(day, weekOffset);
          return (
            <div key={day} className="bg-white rounded-xl border border-purple-100 p-3 min-h-[120px]">
              <T>
                <div className="text-xs font-semibold text-purple-600 mb-1">{dayNames[day]}</div>
              </T>
              <div className="text-xs text-gray-400 mb-2">
                <DateTime>{date}</DateTime>
              </div>
              {dayClasses.length === 0 ? (
                <p className="text-xs text-gray-300 italic"><T>No classes</T></p>
              ) : (
                <div className="space-y-2">
                  {dayClasses.map((cls) => {
                    const classDate = new Date(date);
                    classDate.setHours(cls.hour, cls.minute);
                    const instructor = instructors.find((i) => i.id === cls.instructorId);
                    return (
                      <Link
                        key={cls.id}
                        href={`/classes/${cls.id}`}
                        className="block bg-purple-50 rounded-lg p-2 hover:bg-purple-100 transition-colors"
                      >
                        <T>
                          <p className="text-xs font-medium text-gray-800 leading-tight">{cls.name}</p>
                          <p className="text-xs text-gray-500">
                            <DateTime options={{ timeStyle: "short" }}>{classDate}</DateTime>
                            {" "} — <Num>{cls.duration}</Num> min
                          </p>
                          <p className="text-xs text-gray-400">{instructor?.name}</p>
                          <div className="mt-1">
                            <Branch
                              branch={cls.level}
                              beginner={<span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded">Beginner</span>}
                              intermediate={<span className="text-xs bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded">Intermediate</span>}
                              advanced={<span className="text-xs bg-red-100 text-red-700 px-1.5 py-0.5 rounded">Advanced</span>}
                            />
                          </div>
                          <p className="text-xs text-gray-400 mt-1">
                            <Plural
                              n={cls.spotsLeft}
                              singular={<><Num>{cls.spotsLeft}</Num> spot left</>}
                              plural={<><Num>{cls.spotsLeft}</Num> spots left</>}
                            />
                          </p>
                        </T>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

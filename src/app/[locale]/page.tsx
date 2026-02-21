import Link from "next/link";
import { T, Num } from "gt-next";
import { yogaClasses } from "@/data/classes";
import { instructors } from "@/data/instructors";

const featuredClasses = yogaClasses.slice(0, 3);
const featuredInstructor = instructors[0];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-purple-700 via-purple-600 to-purple-800 text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <T>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Find Your Balance, Find Your Strength</h1>
            <p className="text-lg md:text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
              Welcome to Serenity Yoga Studio. We offer a variety of yoga classes for all levels, guided by experienced instructors in a peaceful, welcoming environment.
            </p>
          </T>
          <Link
            href="/schedule"
            className="inline-block bg-white text-purple-700 font-semibold px-8 py-3 rounded-lg hover:bg-purple-50 transition-colors"
          >
            <T>View Class Schedule</T>
          </Link>
        </div>
      </section>

      {/* Featured Classes */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <T>
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">Featured Classes</h2>
        </T>
        <div className="grid md:grid-cols-3 gap-6">
          {featuredClasses.map((cls) => (
            <Link
              key={cls.id}
              href={`/classes/${cls.id}`}
              className="bg-white rounded-xl p-6 shadow-sm border border-purple-100 hover:shadow-md transition-shadow"
            >
              <T>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium bg-purple-100 text-purple-700 px-2 py-1 rounded-full capitalize">
                    {cls.style}
                  </span>
                  <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded-full capitalize">
                    {cls.level}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{cls.name}</h3>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">{cls.description}</p>
                <p className="text-sm text-purple-600 font-medium">
                  <Num>{cls.duration}</Num> min
                </p>
              </T>
            </Link>
          ))}
        </div>
      </section>

      {/* Instructor Spotlight */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
          <div
            className="w-32 h-32 rounded-full flex-shrink-0"
            style={{ backgroundColor: featuredInstructor.color }}
          />
          <div>
            <T>
              <p className="text-sm text-purple-600 font-medium mb-2">Instructor Spotlight</p>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">{featuredInstructor.name}</h2>
              <p className="text-gray-600 mb-3">{featuredInstructor.bio}</p>
              <p className="text-sm text-gray-500">
                {featuredInstructor.specialty} — <Num>{featuredInstructor.yearsExperience}</Num> years of experience
              </p>
            </T>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center">
        <T>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Ready to Begin Your Practice?</h2>
          <p className="text-gray-600 mb-8 max-w-lg mx-auto">
            Join our community of practitioners and discover the transformative power of yoga.
          </p>
        </T>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/schedule" className="bg-purple-700 text-white font-semibold px-8 py-3 rounded-lg hover:bg-purple-800 transition-colors">
            <T>Browse Schedule</T>
          </Link>
          <Link href="/pricing" className="border border-purple-300 text-purple-700 font-semibold px-8 py-3 rounded-lg hover:bg-purple-50 transition-colors">
            <T>View Pricing</T>
          </Link>
        </div>
      </section>
    </div>
  );
}

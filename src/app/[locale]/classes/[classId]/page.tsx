import Link from "next/link";
import { T, Num, Plural, Branch } from "gt-next";
import { yogaClasses } from "@/data/classes";
import { instructors } from "@/data/instructors";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return yogaClasses.map((cls) => ({ classId: cls.id }));
}

export default async function ClassDetailPage({ params }: { params: Promise<{ classId: string }> }) {
  const { classId } = await params;
  const cls = yogaClasses.find((c) => c.id === classId);
  if (!cls) return notFound();

  const instructor = instructors.find((i) => i.id === cls.instructorId);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/schedule" className="text-sm text-purple-600 hover:text-purple-700 mb-6 inline-block">
        <T>Back to Schedule</T>
      </Link>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="md:col-span-2">
          <T>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-medium bg-purple-100 text-purple-700 px-2 py-1 rounded-full capitalize">{cls.style}</span>
              <Branch
                branch={cls.level}
                beginner={<span className="text-xs font-medium bg-green-100 text-green-700 px-2 py-1 rounded-full">Beginner</span>}
                intermediate={<span className="text-xs font-medium bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">Intermediate</span>}
                advanced={<span className="text-xs font-medium bg-red-100 text-red-700 px-2 py-1 rounded-full">Advanced</span>}
              />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">{cls.name}</h1>
            <p className="text-gray-600 mb-6 leading-relaxed">{cls.description}</p>
          </T>

          <T>
            <div className="flex flex-wrap gap-4 mb-8 text-sm text-gray-600">
              <div className="bg-purple-50 rounded-lg px-4 py-2">
                Duration: <Num>{cls.duration}</Num> min
              </div>
              <div className="bg-purple-50 rounded-lg px-4 py-2">
                Capacity: <Num>{cls.capacity}</Num> students
              </div>
              <div className="bg-purple-50 rounded-lg px-4 py-2">
                <Plural
                  n={cls.spotsLeft}
                  singular={<><Num>{cls.spotsLeft}</Num> spot remaining</>}
                  plural={<><Num>{cls.spotsLeft}</Num> spots remaining</>}
                />
              </div>
            </div>
          </T>

          <T>
            <h2 className="text-xl font-semibold text-gray-800 mb-3">Benefits</h2>
            <ul className="space-y-2 mb-8">
              {cls.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-600">
                  <span className="text-purple-500 mt-1 flex-shrink-0">-</span>
                  {benefit}
                </li>
              ))}
            </ul>
          </T>

          <T>
            <h2 className="text-xl font-semibold text-gray-800 mb-3">What to Bring</h2>
            <ul className="space-y-2">
              {cls.whatToBring.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-600">
                  <span className="text-purple-500 mt-1 flex-shrink-0">-</span>
                  {item}
                </li>
              ))}
            </ul>
          </T>
        </div>

        {/* Instructor sidebar */}
        {instructor && (
          <div className="bg-white rounded-xl border border-purple-100 p-6 h-fit">
            <div
              className="w-20 h-20 rounded-full mx-auto mb-4"
              style={{ backgroundColor: instructor.color }}
            />
            <T>
              <h3 className="text-lg font-semibold text-gray-800 text-center mb-2">{instructor.name}</h3>
              <p className="text-sm text-purple-600 text-center mb-3">{instructor.specialty}</p>
              <p className="text-sm text-gray-600 mb-4">{instructor.bio}</p>
              <div className="text-xs text-gray-500 space-y-1">
                <p><Num>{instructor.yearsExperience}</Num> years of experience</p>
                {instructor.certifications.map((cert, i) => (
                  <p key={i}>{cert}</p>
                ))}
              </div>
            </T>
            <Link
              href="/instructors"
              className="block text-center text-sm text-purple-600 hover:text-purple-700 mt-4"
            >
              <T>View All Instructors</T>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

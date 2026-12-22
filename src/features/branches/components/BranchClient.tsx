"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import { allBranches } from "@/data/labs";
import type { Lab } from "@/types/lab";

function formatSemesterLabel(semester: number): string {
  if (semester === 1) return "1st Semester";
  if (semester === 2) return "2nd Semester";
  if (semester === 3) return "3rd Semester";
  return `${semester}th Semester`;
}

function LabRow({ lab }: { lab: Lab }) {
  return (
    <div className="border-b border-gray-100 p-6 hover:bg-gray-50 transition-colors last:border-b-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
            <h3 className="text-[#004b87] font-semibold text-lg">{lab.title}</h3>
            {lab.shortName && (
              <span className="rounded bg-blue-50 px-2 py-0.5 text-xs font-semibold text-[#0b5c9e]">
                {lab.shortName}
              </span>
            )}
          </div>
          {lab.desc && (
            <p className="text-sm text-gray-600 mb-2.5 max-w-2xl">{lab.desc}</p>
          )}
          <div className="flex gap-6 text-sm text-gray-500">
            <span className="text-[#d97706] cursor-pointer hover:underline flex items-center gap-1">
              Reference Books <span className="text-[10px]">▼</span>
            </span>
            <span className="text-[#d97706] cursor-pointer hover:underline flex items-center gap-1">
              Syllabus Mapping <span className="text-[10px]">▼</span>
            </span>
          </div>
        </div>
        <div>
          <Link
            href={`/labs/${lab.slug || "analog-digital-electronics-i"}`}
            className="inline-block bg-[#0b5c9e] text-white text-sm px-6 py-2 rounded shadow hover:bg-blue-800 transition-colors"
          >
            Go to Lab
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function BranchClient({ slug }: { slug: string }) {
  const branch = allBranches.find((b) => b.slug === slug) || allBranches[0];
  const [selectedSemester, setSelectedSemester] = useState<string>("all");

  const { semesterGroups, otherLabs, hasSemesters } = useMemo(() => {
    const grouped = new Map<number, Lab[]>();
    const ungrouped: Lab[] = [];

    for (const lab of branch.labs) {
      if (typeof lab.semester === "number") {
        const list = grouped.get(lab.semester) ?? [];
        list.push(lab);
        grouped.set(lab.semester, list);
      } else {
        ungrouped.push(lab);
      }
    }

    const sortedSemesters = Array.from(grouped.entries()).sort(
      ([semA], [semB]) => semA - semB
    );

    return {
      semesterGroups: sortedSemesters,
      otherLabs: ungrouped,
      hasSemesters: sortedSemesters.length > 0,
    };
  }, [branch.labs]);

  const visibleSemesterGroups =
    selectedSemester === "all"
      ? semesterGroups
      : semesterGroups.filter(([sem]) => String(sem) === selectedSemester);

  const showOtherLabs =
    otherLabs.length > 0 &&
    (selectedSemester === "all" || selectedSemester === "other");

  return (
    <>
      <PageHeader
        title={branch.title}
        breadcrumb={`Branches > ${branch.title}`}
        description={`Explore our comprehensive collection of virtual laboratories for ${branch.title}.`}
      />

      <main className="max-w-[1200px] mx-auto mt-12 px-8 pb-24">
        <div className="bg-white border border-gray-200 shadow-sm w-full">
          <div className="p-4 border-b border-gray-200 bg-gray-50 text-sm text-gray-600 flex flex-wrap justify-between items-center gap-3">
            <span>Home &raquo; Broad Areas &raquo; {branch.title}</span>
            <Link
              href="/labs"
              className="text-[#0b5c9e] hover:underline font-medium"
            >
              &larr; Back to All Labs
            </Link>
          </div>

          {hasSemesters ? (
            <>
              {/* Semester Filter Tabs */}
              <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 bg-white px-6 py-4">
                <span className="mr-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Filter by Semester:
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedSemester("all")}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    selectedSemester === "all"
                      ? "bg-[#0b5c9e] text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  All Semesters
                </button>
                {semesterGroups.map(([semester, labs]) => (
                  <button
                    key={semester}
                    type="button"
                    onClick={() => setSelectedSemester(String(semester))}
                    className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                      selectedSemester === String(semester)
                        ? "bg-[#0b5c9e] text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {formatSemesterLabel(semester)} ({labs.length})
                  </button>
                ))}
                {otherLabs.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedSemester("other")}
                    className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                      selectedSemester === "other"
                        ? "bg-[#0b5c9e] text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Other Labs ({otherLabs.length})
                  </button>
                )}
              </div>

              {/* Semester-wise Grouped Sections */}
              <div className="flex flex-col">
                {visibleSemesterGroups.map(([semester, labs]) => (
                  <section key={semester} className="border-b border-gray-200 last:border-b-0">
                    <div className="flex items-center justify-between bg-[#eef5fb] px-6 py-3 border-b border-blue-100">
                      <h2 className="text-base font-bold text-[#003b5c]">
                        {formatSemesterLabel(semester)}
                      </h2>
                      <span className="text-xs font-semibold text-[#0b5c9e]">
                        {labs.length} {labs.length === 1 ? "Lab" : "Labs"}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      {labs.map((lab) => (
                        <LabRow key={lab.slug} lab={lab} />
                      ))}
                    </div>
                  </section>
                ))}

                {showOtherLabs && (
                  <section className="border-b border-gray-200 last:border-b-0">
                    <div className="flex items-center justify-between bg-gray-100 px-6 py-3 border-b border-gray-200">
                      <h2 className="text-base font-bold text-gray-800">
                        Other / Additional Labs
                      </h2>
                      <span className="text-xs font-semibold text-gray-600">
                        {otherLabs.length}{" "}
                        {otherLabs.length === 1 ? "Lab" : "Labs"}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      {otherLabs.map((lab) => (
                        <LabRow key={lab.slug} lab={lab} />
                      ))}
                    </div>
                  </section>
                )}
              </div>
            </>
          ) : (
            <div className="flex flex-col">
              {branch.labs.map((lab) => (
                <LabRow key={lab.slug} lab={lab} />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}

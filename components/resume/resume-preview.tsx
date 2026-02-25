"use client"

import { forwardRef } from "react"
import { Mail, Phone, MapPin, Globe, Linkedin, ExternalLink } from "lucide-react"
import type { ResumeData } from "@/lib/resume-types"

interface ResumePreviewProps {
  data: ResumeData
}

function formatDate(dateStr: string): string {
  if (!dateStr) return ""
  const [year, month] = dateStr.split("-")
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ]
  const monthIndex = parseInt(month, 10) - 1
  return `${monthNames[monthIndex]} ${year}`
}

export const ResumePreview = forwardRef<HTMLDivElement, ResumePreviewProps>(
  function ResumePreview({ data }, ref) {
    const { personal, summary, experience, education, skills, projects } = data
    const hasContent =
      personal.fullName ||
      summary ||
      experience.length > 0 ||
      education.length > 0 ||
      skills.length > 0 ||
      projects.length > 0

    if (!hasContent) {
      return (
        <div className="flex items-center justify-center h-full text-center p-8">
          <div className="space-y-3">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-[#00E6B8]/10 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-[#00E6B8]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <p className="text-[#CFCFCF] text-sm">
              Fill in the form to see your resume preview
            </p>
            <p className="text-[#CFCFCF]/50 text-xs">
              Or click &ldquo;Load Sample&rdquo; to see an example
            </p>
          </div>
        </div>
      )
    }

    return (
      <div
        ref={ref}
        id="resume-preview"
        className="bg-white text-gray-900 p-8 md:p-10 min-h-full font-[system-ui,_-apple-system,_sans-serif]"
        style={{ fontSize: "14px", lineHeight: "1.5" }}
      >
        {/* Header */}
        {(personal.fullName || personal.title) && (
          <header className="mb-6 border-b-2 border-gray-800 pb-4">
            {personal.fullName && (
              <h1
                className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight"
                style={{ marginBottom: "4px" }}
              >
                {personal.fullName}
              </h1>
            )}
            {personal.title && (
              <p className="text-base text-[#00796B] font-medium">{personal.title}</p>
            )}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-xs text-gray-600">
              {personal.email && (
                <span className="flex items-center gap-1">
                  <Mail size={12} className="text-gray-400" />
                  {personal.email}
                </span>
              )}
              {personal.phone && (
                <span className="flex items-center gap-1">
                  <Phone size={12} className="text-gray-400" />
                  {personal.phone}
                </span>
              )}
              {personal.location && (
                <span className="flex items-center gap-1">
                  <MapPin size={12} className="text-gray-400" />
                  {personal.location}
                </span>
              )}
              {personal.website && (
                <span className="flex items-center gap-1">
                  <Globe size={12} className="text-gray-400" />
                  {personal.website}
                </span>
              )}
              {personal.linkedin && (
                <span className="flex items-center gap-1">
                  <Linkedin size={12} className="text-gray-400" />
                  {personal.linkedin}
                </span>
              )}
            </div>
          </header>
        )}

        {/* Summary */}
        {summary && (
          <section className="mb-5">
            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2 border-b border-gray-200 pb-1">
              Professional Summary
            </h2>
            <p className="text-gray-700 text-[13px] leading-relaxed">{summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="mb-5">
            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3 border-b border-gray-200 pb-1">
              Work Experience
            </h2>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900 text-[14px]">
                        {exp.position || "Position"}
                      </h3>
                      <p className="text-[13px] text-[#00796B] font-medium">
                        {exp.company || "Company"}
                        {exp.location && (
                          <span className="text-gray-500"> &mdash; {exp.location}</span>
                        )}
                      </p>
                    </div>
                    <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                      {formatDate(exp.startDate)}
                      {(exp.startDate || exp.endDate || exp.current) && " - "}
                      {exp.current ? "Present" : formatDate(exp.endDate)}
                    </span>
                  </div>
                  {exp.description && (
                    <div className="mt-1.5 text-[13px] text-gray-700 leading-relaxed">
                      {exp.description.split("\n").map((line, i) => (
                        <p key={i} className={i > 0 ? "mt-1" : ""}>
                          {line}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="mb-5">
            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3 border-b border-gray-200 pb-1">
              Education
            </h2>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id} className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-[14px]">
                      {edu.school || "School"}
                    </h3>
                    <p className="text-[13px] text-gray-700">
                      {edu.degree}
                      {edu.degree && edu.field && " in "}
                      {edu.field}
                      {edu.gpa && (
                        <span className="text-gray-500"> &mdash; GPA: {edu.gpa}</span>
                      )}
                    </p>
                  </div>
                  <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                    {formatDate(edu.startDate)}
                    {(edu.startDate || edu.endDate) && " - "}
                    {formatDate(edu.endDate)}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section className="mb-5">
            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2 border-b border-gray-200 pb-1">
              Skills
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-0.5 text-xs font-medium bg-gray-100 text-gray-700 rounded-md border border-gray-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="mb-2">
            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3 border-b border-gray-200 pb-1">
              Projects
            </h2>
            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-900 text-[14px]">
                      {proj.name || "Project"}
                    </h3>
                    {proj.url && (
                      <span className="flex items-center text-xs text-[#00796B]">
                        <ExternalLink size={10} className="mr-0.5" />
                        {proj.url}
                      </span>
                    )}
                  </div>
                  {proj.technologies && (
                    <p className="text-xs text-gray-500 mt-0.5">{proj.technologies}</p>
                  )}
                  {proj.description && (
                    <p className="text-[13px] text-gray-700 mt-1 leading-relaxed">
                      {proj.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    )
  }
)

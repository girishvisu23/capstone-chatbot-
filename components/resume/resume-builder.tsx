"use client"

import { useCallback, useRef, useState } from "react"
import { motion } from "framer-motion"
import { Download, Eye, PenLine, ArrowLeft, RotateCcw } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ResumeForm } from "./resume-form"
import { ResumePreview } from "./resume-preview"
import type { ResumeData } from "@/lib/resume-types"
import { emptyResume } from "@/lib/resume-types"

export function ResumeBuilder() {
  const [resumeData, setResumeData] = useState<ResumeData>(emptyResume)
  const [activeView, setActiveView] = useState<"edit" | "preview">("edit")
  const previewRef = useRef<HTMLDivElement>(null)

  const handleChange = useCallback((data: ResumeData) => {
    setResumeData(data)
  }, [])

  const handleReset = () => {
    setResumeData(emptyResume)
  }

  const handleDownloadPdf = () => {
    const printWindow = window.open("", "_blank")
    if (!printWindow) return

    const previewEl = document.getElementById("resume-preview")
    if (!previewEl) return

    const clonedContent = previewEl.cloneNode(true) as HTMLElement

    clonedContent.querySelectorAll("svg").forEach((svg) => {
      const span = document.createElement("span")
      span.textContent = ""
      svg.replaceWith(span)
    })

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${resumeData.personal.fullName || "Resume"}</title>
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            body {
              font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
              color: #111827;
              background: white;
              font-size: 14px;
              line-height: 1.5;
              padding: 40px;
            }
            header {
              margin-bottom: 24px;
              border-bottom: 2px solid #1f2937;
              padding-bottom: 16px;
            }
            header h1 {
              font-size: 28px;
              font-weight: 700;
              color: #111827;
              letter-spacing: -0.025em;
              margin-bottom: 4px;
            }
            header .title {
              font-size: 16px;
              color: #00796B;
              font-weight: 500;
            }
            header .contact-info {
              display: flex;
              flex-wrap: wrap;
              gap: 16px;
              margin-top: 12px;
              font-size: 12px;
              color: #4b5563;
            }
            header .contact-info span {
              display: flex;
              align-items: center;
              gap: 4px;
            }
            section {
              margin-bottom: 20px;
            }
            section h2 {
              font-size: 13px;
              font-weight: 700;
              text-transform: uppercase;
              letter-spacing: 0.05em;
              color: #111827;
              border-bottom: 1px solid #e5e7eb;
              padding-bottom: 4px;
              margin-bottom: 10px;
            }
            .entry {
              margin-bottom: 14px;
            }
            .entry-header {
              display: flex;
              justify-content: space-between;
              align-items: flex-start;
            }
            .entry h3 {
              font-size: 14px;
              font-weight: 600;
              color: #111827;
            }
            .entry .subtitle {
              font-size: 13px;
              color: #00796B;
              font-weight: 500;
            }
            .entry .subtitle .location {
              color: #6b7280;
            }
            .entry .date {
              font-size: 12px;
              color: #6b7280;
              white-space: nowrap;
              margin-left: 16px;
            }
            .entry .description {
              margin-top: 6px;
              font-size: 13px;
              color: #374151;
              line-height: 1.6;
            }
            .entry .description p {
              margin-top: 4px;
            }
            .entry .description p:first-child {
              margin-top: 0;
            }
            .skills-list {
              display: flex;
              flex-wrap: wrap;
              gap: 6px;
            }
            .skill-tag {
              padding: 2px 10px;
              font-size: 12px;
              font-weight: 500;
              background: #f3f4f6;
              color: #374151;
              border-radius: 6px;
              border: 1px solid #e5e7eb;
            }
            .project-tech {
              font-size: 12px;
              color: #6b7280;
              margin-top: 2px;
            }
            .project-url {
              font-size: 12px;
              color: #00796B;
              margin-left: 8px;
            }
            .edu-details {
              font-size: 13px;
              color: #374151;
            }
            .edu-details .gpa {
              color: #6b7280;
            }
            @media print {
              body { padding: 20px; }
              @page { margin: 0.5in; }
            }
          </style>
        </head>
        <body>
    `)

    if (resumeData.personal.fullName || resumeData.personal.title) {
      printWindow.document.write(`<header>`)
      if (resumeData.personal.fullName) {
        printWindow.document.write(`<h1>${resumeData.personal.fullName}</h1>`)
      }
      if (resumeData.personal.title) {
        printWindow.document.write(`<p class="title">${resumeData.personal.title}</p>`)
      }
      const contacts: string[] = []
      if (resumeData.personal.email)
        contacts.push(`<span>${resumeData.personal.email}</span>`)
      if (resumeData.personal.phone)
        contacts.push(`<span>${resumeData.personal.phone}</span>`)
      if (resumeData.personal.location)
        contacts.push(`<span>${resumeData.personal.location}</span>`)
      if (resumeData.personal.website)
        contacts.push(`<span>${resumeData.personal.website}</span>`)
      if (resumeData.personal.linkedin)
        contacts.push(`<span>${resumeData.personal.linkedin}</span>`)
      if (contacts.length > 0) {
        printWindow.document.write(
          `<div class="contact-info">${contacts.join("")}</div>`
        )
      }
      printWindow.document.write(`</header>`)
    }

    if (resumeData.summary) {
      printWindow.document.write(`
        <section>
          <h2>Professional Summary</h2>
          <p style="font-size:13px;color:#374151;line-height:1.6">${resumeData.summary}</p>
        </section>
      `)
    }

    if (resumeData.experience.length > 0) {
      printWindow.document.write(`<section><h2>Work Experience</h2>`)
      for (const exp of resumeData.experience) {
        const months = [
          "Jan","Feb","Mar","Apr","May","Jun",
          "Jul","Aug","Sep","Oct","Nov","Dec",
        ]
        const fmtDate = (d: string) => {
          if (!d) return ""
          const [y, m] = d.split("-")
          return `${months[parseInt(m, 10) - 1]} ${y}`
        }
        const dateRange = `${fmtDate(exp.startDate)}${exp.startDate || exp.endDate || exp.current ? " - " : ""}${exp.current ? "Present" : fmtDate(exp.endDate)}`
        const descHtml = exp.description
          .split("\n")
          .map((l) => `<p>${l}</p>`)
          .join("")
        printWindow.document.write(`
          <div class="entry">
            <div class="entry-header">
              <div>
                <h3>${exp.position || "Position"}</h3>
                <p class="subtitle">${exp.company || "Company"}${exp.location ? ` <span class="location">&mdash; ${exp.location}</span>` : ""}</p>
              </div>
              <span class="date">${dateRange}</span>
            </div>
            ${exp.description ? `<div class="description">${descHtml}</div>` : ""}
          </div>
        `)
      }
      printWindow.document.write(`</section>`)
    }

    if (resumeData.education.length > 0) {
      printWindow.document.write(`<section><h2>Education</h2>`)
      for (const edu of resumeData.education) {
        const months = [
          "Jan","Feb","Mar","Apr","May","Jun",
          "Jul","Aug","Sep","Oct","Nov","Dec",
        ]
        const fmtDate = (d: string) => {
          if (!d) return ""
          const [y, m] = d.split("-")
          return `${months[parseInt(m, 10) - 1]} ${y}`
        }
        const dateRange = `${fmtDate(edu.startDate)}${edu.startDate || edu.endDate ? " - " : ""}${fmtDate(edu.endDate)}`
        printWindow.document.write(`
          <div class="entry">
            <div class="entry-header">
              <div>
                <h3>${edu.school || "School"}</h3>
                <p class="edu-details">${edu.degree}${edu.degree && edu.field ? " in " : ""}${edu.field}${edu.gpa ? ` <span class="gpa">&mdash; GPA: ${edu.gpa}</span>` : ""}</p>
              </div>
              <span class="date">${dateRange}</span>
            </div>
          </div>
        `)
      }
      printWindow.document.write(`</section>`)
    }

    if (resumeData.skills.length > 0) {
      const tags = resumeData.skills
        .map((s) => `<span class="skill-tag">${s}</span>`)
        .join("")
      printWindow.document.write(`
        <section>
          <h2>Skills</h2>
          <div class="skills-list">${tags}</div>
        </section>
      `)
    }

    if (resumeData.projects.length > 0) {
      printWindow.document.write(`<section><h2>Projects</h2>`)
      for (const proj of resumeData.projects) {
        printWindow.document.write(`
          <div class="entry">
            <h3>${proj.name || "Project"}${proj.url ? `<span class="project-url">${proj.url}</span>` : ""}</h3>
            ${proj.technologies ? `<p class="project-tech">${proj.technologies}</p>` : ""}
            ${proj.description ? `<p style="font-size:13px;color:#374151;margin-top:4px;line-height:1.6">${proj.description}</p>` : ""}
          </div>
        `)
      }
      printWindow.document.write(`</section>`)
    }

    printWindow.document.write(`
        </body>
      </html>
    `)
    printWindow.document.close()

    setTimeout(() => {
      printWindow.print()
    }, 500)
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B0C10] via-[#0f1419] to-[#0B0C10]" />

      <div className="relative z-10 flex flex-col h-screen">
        {/* Top Bar */}
        <header className="flex items-center justify-between px-4 md:px-6 py-4 border-b border-[#00E6B8]/20 bg-[#0B0C10]/60 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button
                variant="ghost"
                size="sm"
                className="text-[#CFCFCF] hover:text-white hover:bg-[#00E6B8]/10"
              >
                <ArrowLeft size={16} />
                Back
              </Button>
            </Link>
            <div className="h-5 w-px bg-[#00E6B8]/20" />
            <div className="flex items-center gap-2">
              <motion.div
                className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#00E6B8] to-[#009E86] flex items-center justify-center text-black font-bold text-xs shadow-lg shadow-[#00E6B8]/30"
                animate={{
                  boxShadow: [
                    "0 0 10px rgba(0, 230, 184, 0.3)",
                    "0 0 20px rgba(0, 230, 184, 0.6)",
                    "0 0 10px rgba(0, 230, 184, 0.3)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                R
              </motion.div>
              <span className="text-white font-semibold text-sm hidden md:inline">
                Resume Builder
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Mobile view toggle */}
            <div className="flex md:hidden rounded-lg bg-[#1A1D21]/80 border border-[#00E6B8]/20 p-0.5">
              <button
                onClick={() => setActiveView("edit")}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  activeView === "edit"
                    ? "bg-[#00E6B8]/20 text-[#00E6B8]"
                    : "text-[#CFCFCF] hover:text-white"
                }`}
              >
                <PenLine size={14} className="inline mr-1" />
                Edit
              </button>
              <button
                onClick={() => setActiveView("preview")}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  activeView === "preview"
                    ? "bg-[#00E6B8]/20 text-[#00E6B8]"
                    : "text-[#CFCFCF] hover:text-white"
                }`}
              >
                <Eye size={14} className="inline mr-1" />
                Preview
              </button>
            </div>

            <Button
              onClick={handleReset}
              variant="ghost"
              size="sm"
              className="text-[#CFCFCF] hover:text-white hover:bg-[#00E6B8]/10"
            >
              <RotateCcw size={14} />
              <span className="hidden md:inline">Reset</span>
            </Button>

            <Button
              onClick={handleDownloadPdf}
              size="sm"
              className="bg-gradient-to-r from-[#00E6B8] to-[#009E86] text-black font-medium hover:from-[#00b894] hover:to-[#008c75] shadow-lg shadow-[#00E6B8]/30"
            >
              <Download size={14} />
              <span className="hidden md:inline">Download PDF</span>
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Form Panel */}
          <div
            className={`w-full md:w-[480px] lg:w-[520px] flex-shrink-0 border-r border-[#00E6B8]/10 overflow-y-auto p-4 md:p-5 ${
              activeView === "preview" ? "hidden md:block" : ""
            }`}
          >
            <ResumeForm data={resumeData} onChange={handleChange} />
          </div>

          {/* Preview Panel */}
          <div
            className={`flex-1 overflow-y-auto bg-[#1A1D21]/30 ${
              activeView === "edit" ? "hidden md:block" : ""
            }`}
          >
            <div className="p-4 md:p-8 flex justify-center">
              <div className="w-full max-w-[800px] shadow-2xl shadow-black/50 rounded-lg overflow-hidden border border-gray-200/10">
                <ResumePreview ref={previewRef} data={resumeData} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

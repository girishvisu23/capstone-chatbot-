"use client"

import { useState } from "react"
import {
  User,
  Briefcase,
  GraduationCap,
  Wrench,
  FolderOpen,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import type {
  ResumeData,
  Experience,
  Education,
  Project,
} from "@/lib/resume-types"
import { generateId, sampleResume } from "@/lib/resume-types"

interface ResumeFormProps {
  data: ResumeData
  onChange: (data: ResumeData) => void
}

type Section = "personal" | "summary" | "experience" | "education" | "skills" | "projects"

export function ResumeForm({ data, onChange }: ResumeFormProps) {
  const [expandedSection, setExpandedSection] = useState<Section>("personal")
  const [skillInput, setSkillInput] = useState("")

  const toggleSection = (section: Section) => {
    setExpandedSection((prev) => (prev === section ? prev : section))
  }

  const updatePersonal = (field: string, value: string) => {
    onChange({ ...data, personal: { ...data.personal, [field]: value } })
  }

  const addExperience = () => {
    const newExp: Experience = {
      id: generateId(),
      company: "",
      position: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    }
    onChange({ ...data, experience: [...data.experience, newExp] })
  }

  const updateExperience = (id: string, field: string, value: string | boolean) => {
    onChange({
      ...data,
      experience: data.experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    })
  }

  const removeExperience = (id: string) => {
    onChange({ ...data, experience: data.experience.filter((exp) => exp.id !== id) })
  }

  const addEducation = () => {
    const newEdu: Education = {
      id: generateId(),
      school: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      gpa: "",
    }
    onChange({ ...data, education: [...data.education, newEdu] })
  }

  const updateEducation = (id: string, field: string, value: string) => {
    onChange({
      ...data,
      education: data.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    })
  }

  const removeEducation = (id: string) => {
    onChange({ ...data, education: data.education.filter((edu) => edu.id !== id) })
  }

  const addSkill = () => {
    const trimmed = skillInput.trim()
    if (trimmed && !data.skills.includes(trimmed)) {
      onChange({ ...data, skills: [...data.skills, trimmed] })
      setSkillInput("")
    }
  }

  const removeSkill = (skill: string) => {
    onChange({ ...data, skills: data.skills.filter((s) => s !== skill) })
  }

  const addProject = () => {
    const newProj: Project = {
      id: generateId(),
      name: "",
      description: "",
      technologies: "",
      url: "",
    }
    onChange({ ...data, projects: [...data.projects, newProj] })
  }

  const updateProject = (id: string, field: string, value: string) => {
    onChange({
      ...data,
      projects: data.projects.map((proj) =>
        proj.id === id ? { ...proj, [field]: value } : proj
      ),
    })
  }

  const removeProject = (id: string) => {
    onChange({ ...data, projects: data.projects.filter((proj) => proj.id !== id) })
  }

  const loadSample = () => {
    onChange(sampleResume)
  }

  const SectionHeader = ({
    section,
    icon: Icon,
    title,
    count,
  }: {
    section: Section
    icon: React.ElementType
    title: string
    count?: number
  }) => {
    const isExpanded = expandedSection === section
    return (
      <button
        onClick={() => toggleSection(section)}
        className="w-full flex items-center justify-between p-4 rounded-xl bg-[#1A1D21]/60 border border-[#00E6B8]/20 hover:border-[#00E6B8]/40 transition-all group"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-[#00E6B8]/10 text-[#00E6B8] group-hover:bg-[#00E6B8]/20 transition-colors">
            <Icon size={18} />
          </div>
          <span className="text-white font-medium text-sm">{title}</span>
          {count !== undefined && count > 0 && (
            <Badge className="bg-[#00E6B8]/20 text-[#00E6B8] border-[#00E6B8]/30 text-xs">
              {count}
            </Badge>
          )}
        </div>
        {isExpanded ? (
          <ChevronUp size={16} className="text-[#CFCFCF]" />
        ) : (
          <ChevronDown size={16} className="text-[#CFCFCF]" />
        )}
      </button>
    )
  }

  const inputClass =
    "bg-[#0B0C10]/60 border-[#00E6B8]/20 text-white placeholder:text-[#CFCFCF]/40 focus:border-[#00E6B8] focus-visible:ring-[#00E6B8]/30 rounded-lg"

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-white">Resume Builder</h2>
        <Button
          onClick={loadSample}
          variant="outline"
          size="sm"
          className="border-[#00E6B8]/40 text-[#00E6B8] hover:bg-[#00E6B8]/10 hover:text-[#00E6B8] bg-transparent"
        >
          <Sparkles size={14} />
          Load Sample
        </Button>
      </div>

      {/* Personal Info */}
      <SectionHeader section="personal" icon={User} title="Personal Information" />
      {expandedSection === "personal" && (
        <div className="space-y-4 p-4 rounded-xl bg-[#0B0C10]/40 border border-[#00E6B8]/10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[#CFCFCF] text-xs">Full Name</Label>
              <Input
                value={data.personal.fullName}
                onChange={(e) => updatePersonal("fullName", e.target.value)}
                placeholder="John Doe"
                className={inputClass}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[#CFCFCF] text-xs">Professional Title</Label>
              <Input
                value={data.personal.title}
                onChange={(e) => updatePersonal("title", e.target.value)}
                placeholder="Senior Developer"
                className={inputClass}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[#CFCFCF] text-xs">Email</Label>
              <Input
                type="email"
                value={data.personal.email}
                onChange={(e) => updatePersonal("email", e.target.value)}
                placeholder="john@example.com"
                className={inputClass}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[#CFCFCF] text-xs">Phone</Label>
              <Input
                value={data.personal.phone}
                onChange={(e) => updatePersonal("phone", e.target.value)}
                placeholder="+1 (555) 123-4567"
                className={inputClass}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[#CFCFCF] text-xs">Location</Label>
              <Input
                value={data.personal.location}
                onChange={(e) => updatePersonal("location", e.target.value)}
                placeholder="San Francisco, CA"
                className={inputClass}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[#CFCFCF] text-xs">Website</Label>
              <Input
                value={data.personal.website}
                onChange={(e) => updatePersonal("website", e.target.value)}
                placeholder="yourwebsite.com"
                className={inputClass}
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label className="text-[#CFCFCF] text-xs">LinkedIn</Label>
              <Input
                value={data.personal.linkedin}
                onChange={(e) => updatePersonal("linkedin", e.target.value)}
                placeholder="linkedin.com/in/johndoe"
                className={inputClass}
              />
            </div>
          </div>
        </div>
      )}

      {/* Summary */}
      <SectionHeader section="summary" icon={User} title="Professional Summary" />
      {expandedSection === "summary" && (
        <div className="space-y-4 p-4 rounded-xl bg-[#0B0C10]/40 border border-[#00E6B8]/10">
          <div className="space-y-2">
            <Label className="text-[#CFCFCF] text-xs">Summary</Label>
            <Textarea
              value={data.summary}
              onChange={(e) => onChange({ ...data, summary: e.target.value })}
              placeholder="Write a brief professional summary highlighting your key strengths and experience..."
              rows={4}
              className={`${inputClass} min-h-[100px]`}
            />
          </div>
        </div>
      )}

      {/* Experience */}
      <SectionHeader
        section="experience"
        icon={Briefcase}
        title="Work Experience"
        count={data.experience.length}
      />
      {expandedSection === "experience" && (
        <div className="space-y-4 p-4 rounded-xl bg-[#0B0C10]/40 border border-[#00E6B8]/10">
          {data.experience.map((exp, index) => (
            <div
              key={exp.id}
              className="space-y-3 p-4 rounded-lg bg-[#1A1D21]/40 border border-[#00E6B8]/10 relative"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#00E6B8] font-medium">
                  Position {index + 1}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeExperience(exp.id)}
                  className="text-red-400 hover:text-red-300 hover:bg-red-400/10 h-7 w-7 p-0"
                >
                  <Trash2 size={14} />
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-[#CFCFCF] text-xs">Company</Label>
                  <Input
                    value={exp.company}
                    onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                    placeholder="Company Name"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#CFCFCF] text-xs">Position</Label>
                  <Input
                    value={exp.position}
                    onChange={(e) => updateExperience(exp.id, "position", e.target.value)}
                    placeholder="Job Title"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#CFCFCF] text-xs">Location</Label>
                  <Input
                    value={exp.location}
                    onChange={(e) => updateExperience(exp.id, "location", e.target.value)}
                    placeholder="City, State"
                    className={inputClass}
                  />
                </div>
                <div className="flex items-end gap-2">
                  <div className="flex-1 space-y-1.5">
                    <Label className="text-[#CFCFCF] text-xs">Start Date</Label>
                    <Input
                      type="month"
                      value={exp.startDate}
                      onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <Label className="text-[#CFCFCF] text-xs">End Date</Label>
                    <Input
                      type="month"
                      value={exp.endDate}
                      onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                      disabled={exp.current}
                      placeholder="Present"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={exp.current}
                  onChange={(e) => updateExperience(exp.id, "current", e.target.checked)}
                  className="rounded border-[#00E6B8]/40 bg-transparent text-[#00E6B8] focus:ring-[#00E6B8]/30"
                />
                <span className="text-xs text-[#CFCFCF]">Currently working here</span>
              </label>
              <div className="space-y-1.5">
                <Label className="text-[#CFCFCF] text-xs">Description</Label>
                <Textarea
                  value={exp.description}
                  onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                  placeholder="Describe your responsibilities and achievements..."
                  rows={3}
                  className={`${inputClass} min-h-[80px]`}
                />
              </div>
            </div>
          ))}
          <Button
            onClick={addExperience}
            variant="outline"
            className="w-full border-dashed border-[#00E6B8]/30 text-[#00E6B8] hover:bg-[#00E6B8]/10 hover:text-[#00E6B8] bg-transparent"
          >
            <Plus size={16} />
            Add Experience
          </Button>
        </div>
      )}

      {/* Education */}
      <SectionHeader
        section="education"
        icon={GraduationCap}
        title="Education"
        count={data.education.length}
      />
      {expandedSection === "education" && (
        <div className="space-y-4 p-4 rounded-xl bg-[#0B0C10]/40 border border-[#00E6B8]/10">
          {data.education.map((edu, index) => (
            <div
              key={edu.id}
              className="space-y-3 p-4 rounded-lg bg-[#1A1D21]/40 border border-[#00E6B8]/10 relative"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#00E6B8] font-medium">
                  Education {index + 1}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeEducation(edu.id)}
                  className="text-red-400 hover:text-red-300 hover:bg-red-400/10 h-7 w-7 p-0"
                >
                  <Trash2 size={14} />
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1.5 md:col-span-2">
                  <Label className="text-[#CFCFCF] text-xs">School</Label>
                  <Input
                    value={edu.school}
                    onChange={(e) => updateEducation(edu.id, "school", e.target.value)}
                    placeholder="University Name"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#CFCFCF] text-xs">Degree</Label>
                  <Input
                    value={edu.degree}
                    onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                    placeholder="Bachelor of Science"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#CFCFCF] text-xs">Field of Study</Label>
                  <Input
                    value={edu.field}
                    onChange={(e) => updateEducation(edu.id, "field", e.target.value)}
                    placeholder="Computer Science"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#CFCFCF] text-xs">Start Date</Label>
                  <Input
                    type="month"
                    value={edu.startDate}
                    onChange={(e) => updateEducation(edu.id, "startDate", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#CFCFCF] text-xs">End Date</Label>
                  <Input
                    type="month"
                    value={edu.endDate}
                    onChange={(e) => updateEducation(edu.id, "endDate", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#CFCFCF] text-xs">GPA (optional)</Label>
                  <Input
                    value={edu.gpa}
                    onChange={(e) => updateEducation(edu.id, "gpa", e.target.value)}
                    placeholder="3.8"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          ))}
          <Button
            onClick={addEducation}
            variant="outline"
            className="w-full border-dashed border-[#00E6B8]/30 text-[#00E6B8] hover:bg-[#00E6B8]/10 hover:text-[#00E6B8] bg-transparent"
          >
            <Plus size={16} />
            Add Education
          </Button>
        </div>
      )}

      {/* Skills */}
      <SectionHeader
        section="skills"
        icon={Wrench}
        title="Skills"
        count={data.skills.length}
      />
      {expandedSection === "skills" && (
        <div className="space-y-4 p-4 rounded-xl bg-[#0B0C10]/40 border border-[#00E6B8]/10">
          <div className="flex gap-2">
            <Input
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  addSkill()
                }
              }}
              placeholder="Type a skill and press Enter..."
              className={`flex-1 ${inputClass}`}
            />
            <Button
              onClick={addSkill}
              disabled={!skillInput.trim()}
              className="bg-[#00E6B8] text-black hover:bg-[#00E6B8]/80"
            >
              <Plus size={16} />
            </Button>
          </div>
          {data.skills.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <Badge
                  key={skill}
                  className="bg-[#00E6B8]/15 text-[#00E6B8] border border-[#00E6B8]/30 px-3 py-1 cursor-pointer hover:bg-red-500/20 hover:text-red-400 hover:border-red-400/30 transition-colors"
                  onClick={() => removeSkill(skill)}
                >
                  {skill} &times;
                </Badge>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Projects */}
      <SectionHeader
        section="projects"
        icon={FolderOpen}
        title="Projects"
        count={data.projects.length}
      />
      {expandedSection === "projects" && (
        <div className="space-y-4 p-4 rounded-xl bg-[#0B0C10]/40 border border-[#00E6B8]/10">
          {data.projects.map((proj, index) => (
            <div
              key={proj.id}
              className="space-y-3 p-4 rounded-lg bg-[#1A1D21]/40 border border-[#00E6B8]/10 relative"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#00E6B8] font-medium">
                  Project {index + 1}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeProject(proj.id)}
                  className="text-red-400 hover:text-red-300 hover:bg-red-400/10 h-7 w-7 p-0"
                >
                  <Trash2 size={14} />
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-[#CFCFCF] text-xs">Project Name</Label>
                  <Input
                    value={proj.name}
                    onChange={(e) => updateProject(proj.id, "name", e.target.value)}
                    placeholder="Project Name"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#CFCFCF] text-xs">URL (optional)</Label>
                  <Input
                    value={proj.url}
                    onChange={(e) => updateProject(proj.id, "url", e.target.value)}
                    placeholder="github.com/user/project"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <Label className="text-[#CFCFCF] text-xs">Technologies</Label>
                  <Input
                    value={proj.technologies}
                    onChange={(e) => updateProject(proj.id, "technologies", e.target.value)}
                    placeholder="React, Node.js, PostgreSQL"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <Label className="text-[#CFCFCF] text-xs">Description</Label>
                  <Textarea
                    value={proj.description}
                    onChange={(e) => updateProject(proj.id, "description", e.target.value)}
                    placeholder="Describe the project..."
                    rows={2}
                    className={`${inputClass} min-h-[60px]`}
                  />
                </div>
              </div>
            </div>
          ))}
          <Button
            onClick={addProject}
            variant="outline"
            className="w-full border-dashed border-[#00E6B8]/30 text-[#00E6B8] hover:bg-[#00E6B8]/10 hover:text-[#00E6B8] bg-transparent"
          >
            <Plus size={16} />
            Add Project
          </Button>
        </div>
      )}
    </div>
  )
}

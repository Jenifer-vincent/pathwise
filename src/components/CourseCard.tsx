import { ExternalLink, Map } from "lucide-react";
import { useState } from "react";
import { Course, platformColors, levelColors } from "@/data/courses";
import CourseRoadmap from "./CourseRoadmap";

interface CourseCardProps {
  course: Course;
  index: number;
  isActive: boolean;
  onToggle: () => void;
}

const CourseCard = ({ course, index, isActive, onToggle }: CourseCardProps) => {

  return (
    <div
      className={`glass-card group p-5 hover:glow-border transition-all duration-300 animate-fade-up ${isActive ? "ring-2 ring-primary/20 bg-primary/5 shadow-lg" : ""
        }`}
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground text-sm leading-snug mb-2 truncate group-hover:text-primary transition-colors">
            {course.title}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${platformColors[course.platform]}`}>
              {course.platform}
            </span>
            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${levelColors[course.level]}`}>
              {course.level}
            </span>
          </div>
        </div>
        <div className="match-score rounded-lg px-2.5 py-1 text-xs font-bold text-primary-foreground shrink-0">
          {course.matchScore}%
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-2">
        {course.description}
      </p>

      {/* Actions */}
      <div className="flex items-center justify-between gap-2 border-t border-border/50 pt-4 mt-auto">
        <button
          onClick={onToggle}
          className={`flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg transition-all ${isActive
              ? "bg-primary text-primary-foreground shadow-md"
              : "bg-secondary text-primary hover:bg-primary/10"
            }`}
        >
          <Map className="w-3.5 h-3.5" />
          {isActive ? "Hide Roadmap" : "View Roadmap"}
        </button>

        <button className="flex items-center gap-1 text-[11px] text-muted-foreground hover:text-primary transition-colors font-medium">
          Course Link <ExternalLink className="w-3 h-3" />
        </button>
      </div>

      {/* Roadmap Section */}
      {isActive && (
        <CourseRoadmap courseTitle={course.title} />
      )}

      {/* Tags */}
      <div className="flex flex-wrap gap-1 mt-4">
        {course.tags.map((tag) => (
          <span key={tag} className="text-[9px] px-2 py-0.5 rounded-md bg-secondary/50 text-muted-foreground/80 border border-border/30">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default CourseCard;

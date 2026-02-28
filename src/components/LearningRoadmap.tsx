import { RoadmapStep } from "@/data/courses";
import { CheckCircle2, Target } from "lucide-react";

interface LearningRoadmapProps {
  steps: RoadmapStep[];
}

const LearningRoadmap = ({ steps }: LearningRoadmapProps) => {
  return (
    <div className="relative">
      {steps.map((step, i) => (
        <div
          key={step.step}
          className="relative flex gap-6 pb-10 last:pb-0 animate-fade-up"
          style={{ animationDelay: `${0.5 + i * 0.1}s` }}
        >
          {/* Timeline */}
          <div className="flex flex-col items-center shrink-0">
            <div className="timeline-node w-10 h-10 text-sm font-bold text-primary">
              {step.step}
            </div>
            {i < steps.length - 1 && (
              <div className="timeline-line w-0.5 flex-1 mt-2 rounded-full" />
            )}
          </div>

          {/* Content */}
          <div className="glass-card p-5 flex-1 -mt-1">
            <h4 className="font-semibold text-foreground text-sm mb-2">
              {step.title}
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              {step.description}
            </p>
            <div className="flex items-start gap-2 p-3 rounded-lg bg-secondary/50 border border-border/50">
              <Target className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-semibold text-primary uppercase tracking-wider">Milestone</span>
                <p className="text-xs text-muted-foreground mt-0.5">{step.milestone}</p>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Completion */}
      <div
        className="flex items-center gap-3 ml-[1.15rem] mt-2 animate-fade-up"
        style={{ animationDelay: `${0.5 + steps.length * 0.1}s` }}
      >
        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
        <span className="text-xs font-medium text-emerald-400">
          You're now an ML Engineer! 🎉
        </span>
      </div>
    </div>
  );
};

export default LearningRoadmap;

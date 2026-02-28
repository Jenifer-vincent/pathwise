
import { CheckCircle2, ChevronDown, MapPin } from "lucide-react";

interface CourseRoadmapProps {
    courseTitle: string;
}

const CourseRoadmap = ({ courseTitle }: CourseRoadmapProps) => {
    const title = courseTitle.toLowerCase();

    let steps: string[] = [];

    if (title.includes("machine learning")) {
        steps = [
            "Python Basics",
            "Statistics & Probability",
            "Linear Algebra",
            "ML Algorithms",
            "Model Evaluation",
            "Deep Learning Basics"
        ];
    } else if (title.includes("data science")) {
        steps = [
            "Python Programming",
            "Data Cleaning",
            "Exploratory Data Analysis",
            "Visualization",
            "Machine Learning",
            "Deployment Basics"
        ];
    } else if (title.includes("full stack") || title.includes("web development")) {
        steps = [
            "HTML & CSS",
            "JavaScript Fundamentals",
            "React",
            "Backend with Node.js",
            "Database Integration",
            "Deployment"
        ];
    }

    if (steps.length === 0) return null;

    return (
        <div className="mt-4 pt-4 border-t border-border/50 animate-fade-in">
            <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-4 h-4 text-primary" />
                <h4 className="text-sm font-bold text-foreground uppercase tracking-tight">Your Learning Roadmap</h4>
            </div>

            <div className="space-y-3">
                {steps.map((step, index) => (
                    <div
                        key={index}
                        className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/30 transition-colors group"
                    >
                        <div className="w-6 h-6 flex items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20 shrink-0">
                            {index + 1}
                        </div>
                        <span className="text-xs font-medium text-foreground/90 group-hover:text-primary transition-colors">
                            {step}
                        </span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-muted-foreground/30 ml-auto group-hover:text-emerald-400 transition-colors" />
                    </div>
                ))}
            </div>

            <div className="mt-4 flex items-center justify-center">
                <div className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                    <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                    Personalized for your goal
                </div>
            </div>
        </div>
    );
};

export default CourseRoadmap;

import { Loader2 } from "lucide-react";

const LoadingSpinner = () => {
    return (
        <div className="flex flex-col items-center justify-center py-20 animate-fade-up">
            <div className="relative">
                <div className="absolute inset-0 blur-xl bg-primary/20 rounded-full animate-pulse" />
                <Loader2 className="w-12 h-12 text-primary animate-spin relative z-10" />
            </div>
            <p className="mt-4 text-muted-foreground font-medium animate-pulse">
                PathWise is finding the best courses for you...
            </p>
        </div>
    );
};

export default LoadingSpinner;

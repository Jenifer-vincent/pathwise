import { useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import HeroSearch from "@/components/HeroSearch";
import CourseCard from "@/components/CourseCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import FilterChips from "@/components/FilterChips";
import { Course } from "@/data/courses";
import { BookOpen, SearchX } from "lucide-react";

const Index = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [hasResults, setHasResults] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [courses, setCourses] = useState<Course[]>([]);
  const [activeRoadmapId, setActiveRoadmapId] = useState<string | null>(null);

  const handleSearch = useCallback(async (query: string) => {
    setSearchQuery(query);
    setIsLoading(true);
    setHasResults(false);
    setActiveRoadmapId(null);

    try {
      const response = await fetch("http://127.0.0.1:5000/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ goal: query }),
      });

      const data = await response.json();
      setCourses(data.recommendations || []);
      setHasResults(true);
    } catch (error) {
      console.error("Error fetching recommendations:", error);
      setCourses([]);
      setHasResults(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const filteredCourses: Course[] = filter === "All"
    ? courses
    : courses.filter((c) => c.level === filter);

  return (
    <div className="min-h-screen bg-background pt-[68px]">
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <HeroSearch onSearch={handleSearch} isLoading={isLoading} />

      {/* Loading */}
      {isLoading && <LoadingSpinner />}


      {/* Results */}
      {hasResults && !isLoading && (
        <div className="max-w-6xl mx-auto px-4 py-16">
          {/* Query echo */}
          <p className="text-xs text-muted-foreground mb-8 font-mono animate-fade-up">
            Showing results for: <span className="text-primary">"{searchQuery}"</span>
          </p>

          {/* Courses Section */}
          <div className="mb-16">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 animate-fade-up">
              <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
                <BookOpen className="w-5 h-5 text-primary" />
                Recommended Courses
              </h2>
              {courses.length > 0 && <FilterChips active={filter} onChange={setFilter} />}
            </div>

            {filteredCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCourses.map((course, i) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    index={i}
                    isActive={activeRoadmapId === course.id}
                    onToggle={() => setActiveRoadmapId(activeRoadmapId === course.id ? null : course.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 animate-fade-up">
                <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mb-4">
                  <SearchX className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">No relevant courses found</h3>
                <p className="text-sm text-muted-foreground text-center max-w-xs transition-colors">
                  {courses.length === 0
                    ? "Try refining your search query to be more specific to learning goals."
                    : "No courses match the selected difficulty level."}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-border/50 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()}{" "}
            <span className="font-medium text-foreground">PathWise</span>. All rights reserved.
          </p>
          <p className="text-[10px] text-muted-foreground">
            AI Learning Assistant
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

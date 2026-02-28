import { Search } from "lucide-react";
import { useState } from "react";
import heroBg from "@/assets/hero-bg.jpg";

interface HeroSearchProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

const HeroSearch = ({ onSearch, isLoading }: HeroSearchProps) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) onSearch(query.trim());
  };

  return (
    <section className="relative min-h-[70vh] flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 bg-background/60" />
      </div>

      <div className="relative z-10 max-w-3xl w-full text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4 animate-fade-up-delay-1">
          <span className="text-foreground">Path</span>
          <span className="glow-text">Wise</span>
        </h1>

        <p className="text-xl sm:text-2xl font-semibold text-foreground/80 mb-4 animate-fade-up-delay-1">
          Your AI-powered learning companion.
        </p>

        <p className="text-base text-muted-foreground max-w-xl mx-auto mb-10 animate-fade-up-delay-2">
          Discover the right courses and structured learning paths tailored to your goals.
        </p>

        <form onSubmit={handleSubmit} className="animate-fade-up-delay-3">
          <div className="relative max-w-2xl mx-auto">
            <div className="glass-card search-glow flex items-center px-5 py-4 gap-3">
              <Search className="w-5 h-5 text-muted-foreground shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="What do you want to learn today?"
                className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-base"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!query.trim() || isLoading}
                className="px-5 py-2 rounded-lg match-score text-sm font-semibold text-primary-foreground disabled:opacity-40 transition-opacity shrink-0"
              >
                {isLoading ? "Searching…" : "Search"}
              </button>
            </div>
          </div>
        </form>

        <p className="text-xs text-muted-foreground mt-4 animate-fade-up-delay-4">
          Try: "I want to learn machine learning from scratch" or "Become a full-stack developer"
        </p>
      </div>
    </section>
  );
};

export default HeroSearch;

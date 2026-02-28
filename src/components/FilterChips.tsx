interface FilterChipsProps {
  active: string;
  onChange: (filter: string) => void;
}

const filters = ["All", "Beginner", "Intermediate", "Advanced"];

const FilterChips = ({ active, onChange }: FilterChipsProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => onChange(f)}
          className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 ${
            active === f ? "chip-active" : "chip-inactive hover:border-muted-foreground/30"
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
};

export default FilterChips;

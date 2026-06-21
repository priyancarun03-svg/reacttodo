function FilterBar({ filter, setFilter }) {
  const options = ["all", "active", "completed"];

  return (
    <div className="filter-bar">
      {options.map((option) => (
        <button
          key={option}
          className={filter === option ? "active" : ""}
          onClick={() => setFilter(option)}
        >
          {option.charAt(0).toUpperCase() + option.slice(1)}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
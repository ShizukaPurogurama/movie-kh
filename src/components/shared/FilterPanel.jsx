const filterOptions = [
  { key: 'type', label: 'Type' },
  { key: 'genre', label: 'Genre' },
  { key: 'year', label: 'Year' },
  { key: 'language', label: 'Language' },
  { key: 'status', label: 'Status' },
];

export const FilterPanel = ({ filters, setFilters, genreOptions, yearOptions, languageOptions }) => {
  const optionsMap = {
    type: ['all', 'movie', 'series'],
    genre: ['all', ...genreOptions],
    year: ['all', ...yearOptions],
    language: ['all', ...languageOptions],
    status: ['all', 'ongoing', 'completed'],
  };

  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-5">
      {filterOptions.map((filter) => (
        <label key={filter.key} className="space-y-1.5 text-sm text-slate-300">
          <span className="field-label">{filter.label}</span>
          <select
            value={filters[filter.key]}
            onChange={(event) =>
              setFilters((currentFilters) => ({
                ...currentFilters,
                [filter.key]: event.target.value,
              }))
            }
            className="field-input"
          >
            {optionsMap[filter.key].map((option) => (
              <option key={option} value={option}>
                {option === 'all'
                  ? `All ${filter.label}`
                  : option.charAt(0).toUpperCase() + option.slice(1)}
              </option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
};

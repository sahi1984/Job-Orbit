import React, { useState } from "react";
const filterData = [
  {
    filterType: "Location",
    array: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai"],
  },
  {
    filterType: "Industry",
    array: ["Frontend Developer", "Backend Developer", "Full Stack Developer"],
  },
  {
    filterType: "Salary",
    array: ["0-5 LPA", "5-10 LPA", "10+ LPA"],
  },
];
const FilterCard = ({ onFilterChange }) => {
  const [selectedFilters, setSelectedFilters] = useState({});

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h1 className="text-lg font-bold text-slate-900">Filter Jobs</h1>
      <hr className="my-4 border-slate-100" />
      <div className="grid w-full gap-4">
        {filterData.map((data) => {
          return (
            <fieldset key={data.filterType}>
              <h1 className="mb-2 text-sm font-semibold text-slate-700">{data.filterType}</h1>
              {data.array.map((item) => {
                const id = `${data.filterType}-${item}`.replace(
                  /[^a-zA-Z0-9_-]/g,
                  "-",
                );
                return (
                  <label
                    key={item}
                    htmlFor={id}
                    className="my-2 flex cursor-pointer items-center gap-2 text-sm text-slate-600 transition-colors hover:text-indigo-700"
                  >
                    <input
                      id={id}
                      type="radio"
                      name={data.filterType}
                      value={item}
                      checked={selectedFilters[data.filterType] === item}
                      onChange={() => {
                        const nextFilters = {
                          ...selectedFilters,
                          [data.filterType]: item,
                        };
                        setSelectedFilters(nextFilters);
                        onFilterChange?.(nextFilters);
                      }}
                      className="size-4 cursor-pointer accent-indigo-600"
                    />
                    <span>{item}</span>
                  </label>
                );
              })}
              {selectedFilters[data.filterType] && (
                <button
                  type="button"
                  className="mt-1 text-sm font-medium text-indigo-600 underline-offset-4 hover:underline"
                  onClick={() => {
                    const nextFilters = { ...selectedFilters };
                    delete nextFilters[data.filterType];
                    setSelectedFilters(nextFilters);
                    onFilterChange?.(nextFilters);
                  }}
                >
                  Clear {data.filterType.toLowerCase()}
                </button>
              )}
            </fieldset>
          );
        })}
      </div>
    </div>
  );
};

export default FilterCard;

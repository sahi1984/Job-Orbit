import React from "react";
import Navbar from "./shared/Navbar";
import Job from "./Job";
import { useSelector } from "react-redux";
const Browse = () => {
  const { searchedQuery, allJobs } = useSelector((store) => store.jobs);
  const filteredJobs = allJobs.filter((job) =>
    job?.title.toLowerCase().includes(searchedQuery.toLowerCase()),
  );
  return (
    <div>
      <Navbar />
      <div className="mx-auto my-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="my-8 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Search Results: {filteredJobs.length}
        </h1>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((job) => {
            return <Job key={job._id} job={job} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default Browse;

import React from "react";
import LatestJobCards from "./LatestJobCards";
import { useSelector } from "react-redux";
const LatestJobs = () => {
  const { allJobs } = useSelector((store) => store.jobs);
  return (
    <div className="mx-auto my-16 max-w-7xl px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        <span className="text-indigo-600">Latest &amp; Top </span>Job Openings
      </h1>
      <div className="my-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {allJobs.length === 0 ? (
          <span>No Jobs Available</span>
        ) : (
          allJobs
            ?.slice(0, 6)
            .map((job) => <LatestJobCards key={job._id} job={job} />)
        )}
      </div>
    </div>
  );
};

export default LatestJobs;

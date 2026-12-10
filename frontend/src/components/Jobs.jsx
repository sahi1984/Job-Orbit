import React, { useMemo, useState } from "react";
import Navbar from "./shared/Navbar";
import FilterCard from "./FilterCard";
import Job from "./Job";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
const Jobs = () => {
  const { allJobs } = useSelector((store) => store.jobs);
  const [filters, setFilters] = useState({});
  const filteredJobs = useMemo(
    () =>
      allJobs.filter((job) => {
        const location = filters.Location;
        const industry = filters.Industry;
        const salary = filters.Salary;
        const jobLocation = String(
          job?.location || job?.company?.location || "",
        );
        const jobTitle = String(job?.title || "");
        const jobSalary = Number(job?.salary);

        if (
          location &&
          !jobLocation.toLowerCase().includes(location.toLowerCase())
        )
          return false;
        if (
          industry &&
          !jobTitle.toLowerCase().includes(industry.toLowerCase())
        )
          return false;
        if (salary === "0-5 LPA" && !(jobSalary >= 0 && jobSalary < 5))
          return false;
        if (salary === "5-10 LPA" && !(jobSalary >= 5 && jobSalary < 10))
          return false;
        if (salary === "10+ LPA" && !(jobSalary >= 10)) return false;
        return true;
      }),
    [allJobs, filters],
  );
  return (
    <div>
      <Navbar />
      <div className="mx-auto mt-5 max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row">
          <div className="w-full shrink-0 md:w-64 lg:w-72">
            <FilterCard onFilterChange={setFilters} />
          </div>

          {filteredJobs.length === 0 ? (
            <span className="flex min-h-48 flex-1 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white text-slate-500">Job Not Found</span>
          ) : (
            <div className="h-auto flex-1 pb-5 md:h-[calc(100vh-6rem)] md:overflow-y-auto">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredJobs.map((job) => (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.3 }}
                    key={job?._id}
                  >
                    <Job job={job} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Jobs;

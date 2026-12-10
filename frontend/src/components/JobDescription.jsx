import React, { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { User } from "lucide-react";
import axios from "axios";
import { APPLICATION_API_ENDPOINT, JOB_API_ENDPOINT } from "./utils/constant";
import { toast } from "sonner";
import { updateJob } from "@/redux/jobSlice";

const JobDescription = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { allJobs } = useSelector((store) => store.jobs);
  const [jobDetails, setJobDetails] = useState(null);
  const job = jobDetails || allJobs.find((job) => job._id === id);
  const { user } = useSelector((store) => store.auth);
  const [isApplied, setIsApplied] = useState(false);
  const [checkingApplication, setCheckingApplication] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchJob = async () => {
      setCheckingApplication(true);
      try {
        const res = await axios.get(`${JOB_API_ENDPOINT}/get/${id}`, {
          withCredentials: true,
        });
        if (active && res.data.success) setJobDetails(res.data.job);
      } catch (error) {
        console.log(error);
        if (active) setCheckingApplication(false);
      }
    };

    if (id) fetchJob();
    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (!jobDetails) return;
    setIsApplied(
      Boolean(user?._id) &&
        jobDetails.applications?.some(
          (application) =>
            String(application.applicant?._id || application.applicant) ===
            String(user._id),
        ),
    );
    setCheckingApplication(false);
  }, [jobDetails, user?._id]);
  const applyJobHandler = async () => {
    try {
      const res = await axios.get(`${APPLICATION_API_ENDPOINT}/apply/${id}`, {
        withCredentials: true,
      });
      if (res.data.success) {
        // Update local state
        setIsApplied(true);
        // Helps to real time update no. of applicants
        const updateSingleJob = {
          ...job,
          applications: [...job.applications, { applicant: user?._id }],
        };
        dispatch(updateJob(updateSingleJob));
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };
  return (
    <main className="mx-auto my-8 w-full max-w-5xl px-4 sm:my-12 sm:px-6">
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-5 border-b border-slate-100 bg-gradient-to-br from-indigo-50 via-white to-white p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {job?.title}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {job?.company?.name} · {job?.location}
            </p>
          </div>
          <Button
            onClick={isApplied || checkingApplication ? null : applyJobHandler}
            disabled={isApplied || checkingApplication}
            className={`w-full rounded-xl md:w-auto ${isApplied ? "cursor-not-allowed bg-slate-400" : "bg-indigo-600 text-white hover:bg-indigo-700"}`}
          >
            {isApplied ? "Already applied" : "Apply Now"}
          </Button>
        </div>
        <div className="space-y-7 p-6 sm:p-8">
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-indigo-50 font-semibold text-indigo-700" variant="ghost">
              {job?.position} Positions
            </Badge>
            <Badge className="bg-emerald-50 font-semibold text-emerald-700" variant="ghost">
              {job?.jobType}
            </Badge>
            <Badge className="bg-slate-100 font-semibold text-slate-700" variant="ghost">
              {job?.salary} LPA
            </Badge>
          </div>
          <div>
            <h2 className="mb-4 text-lg font-semibold text-slate-900">
              {job?.description}
            </h2>
            <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  About the role
                </dt>
                <dd className="mt-1 leading-relaxed text-slate-700">
                  {job?.description}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Role
                </dt>
                <dd className="mt-1 font-medium text-gray-900">{job?.title}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Location
                </dt>
                <dd className="mt-1 font-medium text-gray-900">
                  {job?.location}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Experience
                </dt>
                <dd className="mt-1 font-medium text-gray-900">
                  {job?.experienceLevel} years
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Salary
                </dt>
                <dd className="mt-1 font-medium text-gray-900">
                  {job?.salary} LPA
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Total applicants
                </dt>
                <dd className="mt-1 font-medium text-gray-900">
                  {job?.applications?.length}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Posted date
                </dt>
                <dd className="mt-1 font-medium text-gray-900">
                  {new Date(job?.createdAt).toLocaleDateString("en-IN")}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </main>
  );
};

export default JobDescription;

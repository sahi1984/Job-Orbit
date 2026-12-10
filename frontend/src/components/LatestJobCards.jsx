import React from "react";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";

const LatestJobCards = ({ job }) => {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/description/${job._id}`)}
      className="cursor-pointer rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-950/5"
    >
      <div>
        <h1 className="text-lg font-semibold text-slate-900">{job?.company?.name}</h1>
        <p className="text-sm text-slate-500">India</p>
      </div>
      <div>
        <h1 className="my-2 text-lg font-bold text-slate-900">{job?.title}</h1>
        <p className="line-clamp-2 text-sm leading-6 text-slate-600">{job?.description}</p>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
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
    </div>
  );
};

export default LatestJobCards;

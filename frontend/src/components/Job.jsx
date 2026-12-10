import React from "react";
import { Button } from "./ui/button";
import { Bookmark } from "lucide-react";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";
import { getDaysAgo } from "./utils/constant";
const Job = ({ job }) => {
  const navigate = useNavigate();
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-950/5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{getDaysAgo(job?.createdAt)}</p>
        <Button variant="outline" className="rounded-full border-slate-200 text-slate-500 hover:border-indigo-200 hover:text-indigo-600" size="icon">
          <Bookmark />
        </Button>
      </div>
      <div className="flex items-center gap-2 my-2">
        <Button className="p-6">
          <Avatar>
            <AvatarImage src={job?.company?.logo} />
          </Avatar>
        </Button>
        <div>
          <h1 className="text-lg font-semibold text-slate-900">{job?.company?.name}</h1>
          <p className="text-sm text-slate-500">India</p>
        </div>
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
      <div className="mt-4 flex items-center gap-3">
        <Button
          onClick={() => navigate(`/description/${job?._id}`)}
          variant="outline"
          className="border-slate-200 text-slate-700 hover:border-indigo-200 hover:text-indigo-700"
        >
          Details
        </Button>
        <Button className="bg-indigo-600 text-white hover:bg-indigo-700">Save for Later</Button>
      </div>
    </div>
  );
};

export default Job;

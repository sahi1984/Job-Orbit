import React, { useState } from "react";
import Navbar from "./shared/Navbar";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Contact, Mail, Pen } from "lucide-react";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import AppliedJobTable from "./AppliedJobTable";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useSelector } from "react-redux";
import useGetAppliedJobs from "@/hooks/useGetAppliedJobs";
const isResume = true;
const Profile = () => {
  useGetAppliedJobs();
  const { user } = useSelector((store) => store.auth);
  const [open, setOpen] = useState(false);
  return (
    <div>
      <Navbar />
      <div className="mx-4 my-6 max-w-6xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:mx-auto sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex min-w-0 items-start gap-4 sm:items-center">
            <Avatar className="h-24 w-24">
              <AvatarImage src={user.profile.profilePhoto} />
            </Avatar>
            <div>
              <h1 className="text-xl font-semibold text-slate-900">
                {user?.fullname}
              </h1>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600">
                {user?.profile?.bio}
              </p>
            </div>
            <Button
              onClick={() => setOpen(true)}
              className="ml-auto shrink-0 md:ml-0"
              variant="outline"
              size="icon"
              aria-label="Edit profile"
            >
              <Pen />
            </Button>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-gray-600">
              <span className="flex items-center gap-2">
                <Mail className="size-4 text-gray-500" />
                {user?.email}
              </span>
              <span className="flex items-center gap-2">
                <Contact className="size-4 text-gray-500" />
                {user?.phoneNumber}
              </span>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-100 pt-6">
          <h1 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-700">
            Skills
          </h1>
          <div className="flex flex-wrap items-center gap-2">
            {user?.profile?.skills.length !== 0 ? (
              user?.profile?.skills.map((item, index) => (
                <Badge key={index}>{item}</Badge>
              ))
            ) : (
              <span>NA</span>
            )}
          </div>
        </div>
        <div className="mt-6 flex w-full max-w-sm flex-col items-start gap-2">
          <Label className="text-sm font-semibold uppercase tracking-wide text-slate-700">
            Resume
          </Label>
          {isResume ? (
            <a
              target="blank"
              href={user?.profile?.resume}
              className="w-full cursor-pointer text-sm font-medium text-indigo-600 hover:underline"
            >
              {user.profile.resumeOriginalName}
            </a>
          ) : (
            <span>NA</span>
          )}
        </div>
      </div>
      <div className="mx-4 mb-8 max-w-6xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:mx-auto sm:p-8">
        <h1 className="mb-4 text-lg font-semibold text-slate-900">
          Applied Jobs
        </h1>
        <AppliedJobTable></AppliedJobTable>
      </div>
      <UpdateProfileDialog open={open} setOpen={setOpen} />
    </div>
  );
};

export default Profile;

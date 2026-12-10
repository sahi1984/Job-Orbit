import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useSelector } from "react-redux";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import axios from "axios";
import { JOB_API_ENDPOINT } from "../utils/constant";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

const PostJob = () => {
  const navigate = useNavigate();
  const { companies } = useSelector((store) => store.company);
  const [input, setInput] = useState({
    title: "",
    description: "",
    requirements: "",
    salary: "",
    location: "",
    jobType: "",
    experience: "",
    position: 0,
    companyId: "",
  });
  const [loading, setLoading] = useState(false);
  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const selectChangeHandler = (value) => {
    setInput({ ...input, companyId: value });
  };
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post(`${JOB_API_ENDPOINT}/post`, input, {
        withCredentials: true,
      });
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/admin/jobs");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <form
          onSubmit={submitHandler}
          className="space-y-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-lg shadow-gray-200/60 sm:p-8"
        >
          <div className="border-b border-gray-100 pb-5">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Post a Job
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Share the role details with potential candidates.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input
                onChange={changeEventHandler}
                value={input.title}
                type="text"
                name="title"
                placeholder="e.g. Senior Product Designer"
                className="h-11 rounded-xl border-gray-200 bg-gray-50/50 px-4 focus-visible:bg-white"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Input
                onChange={changeEventHandler}
                value={input.description}
                type="text"
                name="description"
                placeholder="Describe the role and your team"
                className="h-11 rounded-xl border-gray-200 bg-gray-50/50 px-4 focus-visible:bg-white"
              />
            </div>
            <div className="space-y-2">
              <Label>Requirements</Label>
              <Input
                onChange={changeEventHandler}
                value={input.requirements}
                type="text"
                name="requirements"
                placeholder="Key skills and qualifications"
                className="h-11 rounded-xl border-gray-200 bg-gray-50/50 px-4 focus-visible:bg-white"
              />
            </div>
            <div className="space-y-2">
              <Label>Salary</Label>
              <Input
                onChange={changeEventHandler}
                value={input.salary}
                type="text"
                name="salary"
                placeholder="e.g. 8–12 LPA"
                className="h-11 rounded-xl border-gray-200 bg-gray-50/50 px-4 focus-visible:bg-white"
              />
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <Input
                onChange={changeEventHandler}
                value={input.location}
                type="text"
                name="location"
                placeholder="e.g. Bengaluru, India"
                className="h-11 rounded-xl border-gray-200 bg-gray-50/50 px-4 focus-visible:bg-white"
              />
            </div>
            <div className="space-y-2">
              <Label>Job Type</Label>
              <Input
                onChange={changeEventHandler}
                value={input.jobType}
                type="text"
                name="jobType"
                placeholder="e.g. Full-time"
                className="h-11 rounded-xl border-gray-200 bg-gray-50/50 px-4 focus-visible:bg-white"
              />
            </div>
            <div className="space-y-2">
              <Label>Experience</Label>
              <Input
                onChange={changeEventHandler}
                value={input.experience}
                type="text"
                name="experience"
                placeholder="e.g. 3 years"
                className="h-11 rounded-xl border-gray-200 bg-gray-50/50 px-4 focus-visible:bg-white"
              />
            </div>
            <div className="space-y-2">
              <Label>No. of Position</Label>
              <Input
                onChange={changeEventHandler}
                value={input.position}
                type="number"
                name="position"
                className="h-11 rounded-xl border-gray-200 bg-gray-50/50 px-4 focus-visible:bg-white"
              />
            </div>
          </div>
          {companies.length !== 0 && (
            <div className="space-y-2 sm:max-w-[calc(50%-0.625rem)]">
              <Label>Company</Label>
              <Select
                value={input.companyId}
                onValueChange={selectChangeHandler}
              >
                <SelectTrigger className="h-11 w-full rounded-xl border-gray-200 bg-gray-50/50 px-4 text-sm focus-visible:bg-white">
                  <SelectValue placeholder="Select a company">
                    {
                      companies.find(
                        (company) => company?._id === input.companyId,
                      )?.name
                    }
                  </SelectValue>
                </SelectTrigger>
                <SelectContent
                  align="start"
                  alignItemWithTrigger={false}
                  className="z-[100] bg-white shadow-xl"
                >
                  <SelectGroup>
                    {companies.map((company) => {
                      return (
                        <SelectItem key={company?._id} value={company?._id}>
                          {company?.name}
                        </SelectItem>
                      );
                    })}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          )}
          <div className="flex flex-col gap-4 border-t border-gray-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
            {loading ? (
              <Button className="w-full my-4">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              </Button>
            ) : (
              <Button
                type="submit"
                className="mt-10 h-11 w-full rounded-md bg-slate-800 font-semibold text-white hover:bg-slate-900"
              >
                Post Job
              </Button>
            )}
            {companies.length === 0 && (
              <p className="text-sm text-amber-700">
                Please register a company first before posting a job.
              </p>
            )}
          </div>
        </form>
      </main>
    </div>
  );
};

export default PostJob;

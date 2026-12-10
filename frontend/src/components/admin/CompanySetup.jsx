import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Button } from "../ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import axios from "axios";
import { COMPANY_API_ENDPOINT } from "../utils/constant";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import useGetCompanyById from "@/hooks/useGetCompanyById";
import { useSelector } from "react-redux";

const CompanySetup = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  useGetCompanyById(id);
  const [input, setInput] = useState({
    name: "",
    description: "",
    website: "",
    location: "",
    file: null,
  });
  const { singleCompany } = useSelector((store) => store.company);
  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const changeFileHandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  };
  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", input.name);
    formData.append("description", input.description);
    formData.append("website", input.website);
    formData.append("location", input.location);
    if (input.file) {
      formData.append("file", input.file);
    }
    try {
      setLoading(true);
      const res = await axios.put(
        `${COMPANY_API_ENDPOINT}/update/${id}`,
        formData,
        {
          withCredentials: true,
        },
      );
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/admin/companies");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    setInput({
      name: singleCompany?.name || "",
      description: singleCompany?.description || "",
      website: singleCompany?.website || "",
      location: singleCompany?.location || "",
      file: singleCompany?.file,
    });
  }, [singleCompany]);
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <form
          onSubmit={submitHandler}
          className="mx-auto max-w-3xl rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10"
        >
          <Button
            onClick={() => navigate("/admin/companies")}
            varaint="outline"
            className="mb-6 h-10 cursor-pointer gap-2 rounded-lg border-gray-300 px-4 text-gray-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-gray-100 hover:shadow-md active:translate-y-0"
          >
            <ArrowLeft />
            <span>Back</span>
          </Button>
          <div className="mb-8">
            <h1 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
              Company Setup
            </h1>
          </div>
          <div className="space-y-5">
            <div className="space-y-2">
              <Label>Company Name</Label>
              <Input
                className="h-11"
                value={input.name}
                onChange={changeEventHandler}
                type="text"
                name="name"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Input
                className="h-11"
                value={input.description}
                onChange={changeEventHandler}
                type="text"
                name="description"
              />
            </div>
            <div className="space-y-2">
              <Label>Website</Label>
              <Input
                className="h-11"
                value={input.website}
                onChange={changeEventHandler}
                type="text"
                name="website"
              />
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <Input
                className="h-11"
                value={input.location}
                onChange={changeEventHandler}
                type="text"
                name="location"
              />
            </div>
            <div className="space-y-2">
              <Label>Logo</Label>
              <Input
                className="h-auto min-h-11 cursor-pointer py-2 file:mr-4 file:cursor-pointer file:rounded-md file:border-0 file:bg-gray-100 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-gray-700 hover:file:bg-gray-200"
                onChange={changeFileHandler}
                type="file"
                accept="image/*"
              />
            </div>
          </div>
          {loading ? (
            <Button className="w-full my-4">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            </Button>
          ) : (
            <Button
              type="submit"
              className="mt-10 h-11 w-full rounded-md bg-slate-800 font-semibold text-white hover:bg-slate-900"
            >
              Update
            </Button>
          )}
        </form>
      </main>
    </div>
  );
};

export default CompanySetup;

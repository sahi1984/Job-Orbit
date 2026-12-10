import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { COMPANY_API_ENDPOINT } from "../utils/constant";
import { useDispatch } from "react-redux";
import { setSingleCompany } from "@/redux/companySlice";
import axios from "axios";
import { toast } from "sonner";

const CompanyCreate = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState();
  const registerNewCompany = async () => {
    try {
      const res = await axios.post(
        `${COMPANY_API_ENDPOINT}/register`,
        { companyName },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        },
      );
      if (res?.data?.success) {
        dispatch(setSingleCompany(res.data.company));
        toast.success(res.data.message);
        const companyId = res?.data?.company?._id;
        navigate(`/admin/companies/${companyId}`);
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
              Your Company Name
            </h1>
            <p className="mt-2 text-sm leading-6 text-gray-500 sm:text-base">
              What would you like to give your company Name? You can change this
              later
            </p>
          </div>
          <div className="space-y-2">
            <Label>Company Name</Label>
            <Input
              onChange={(e) => setCompanyName(e.target.value)}
              value={companyName}
              type="text"
              placeholder="JobHunt Microsoft"
            />
          </div>
          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button
              onClick={() => navigate("/admin/companies")}
              variant="outline"
              className="h-11 w-full cursor-pointer rounded-lg border-gray-300 px-6 font-medium text-gray-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-400 hover:bg-gray-100 hover:text-gray-900 hover:shadow-md active:translate-y-0 sm:w-auto sm:min-w-28"
            >
              Cancel
            </Button>
            <Button
              onClick={registerNewCompany}
              className="h-11 w-full cursor-pointer rounded-lg px-6 font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 sm:w-auto sm:min-w-28"
            >
              Continue
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CompanyCreate;

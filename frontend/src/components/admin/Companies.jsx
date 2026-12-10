import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import CompaniesTable from "./CompaniesTable";
import { useNavigate } from "react-router-dom";
import useGetAllCompanies from "@/hooks/useGetAllCompanies";

const Companies = () => {
  useGetAllCompanies();
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  return (
    <div>
      <Navbar />
      <div className="mx-auto my-8 w-full max-w-6xl px-4 sm:my-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            className="h-11 w-full rounded-xl border-gray-200 bg-white px-4 shadow-sm transition-shadow placeholder:text-gray-400 focus-visible:shadow-md sm:max-w-sm"
            placeholder="Filter By Name"
          />
          <Button
            className="h-11 w-full rounded-xl bg-indigo-600 px-5 font-semibold shadow-sm transition-colors hover:bg-indigo-700 sm:w-auto"
            onClick={() => navigate("/admin/companies/create")}
          >
            New Company
          </Button>
        </div>
        <CompaniesTable input={input} />
      </div>
    </div>
  );
};

export default Companies;

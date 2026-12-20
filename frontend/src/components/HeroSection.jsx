import React, { useState } from "react";
import { Button } from "./ui/button";
import { Search } from "lucide-react";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const serachJobHandler = () => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };
  const [query, setQuery] = useState("");
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-indigo-50/80 via-white to-white px-4 text-center">
      <div className="mx-auto my-12 flex max-w-4xl flex-col gap-6 py-8 sm:my-16 sm:py-10">
        <span className="mx-auto rounded-full border border-indigo-100 bg-white px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm">
          Your Career Starts Here
        </span>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Find Your Perfect Job & Build Your Future
        </h1>
        <p className="mx-auto max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          Explore thousands of job opportunities, connect with top companies,
          and take the next step towards a successful career.
        </p>
        <div className="mx-auto flex w-full max-w-xl items-center gap-3 rounded-full border border-slate-200 bg-white p-1.5 pl-5 shadow-lg shadow-slate-200/60 focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-100 sm:gap-4">
          <input
            onChange={(e) => setQuery(e.target.value)}
            value={query}
            type="text"
            placeholder="Find Your Dream Jobs..."
            className="w-full border-none bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400 sm:text-base"
          ></input>
          <Button
            onClick={serachJobHandler}
            className="h-11 rounded-full bg-indigo-600 px-5 text-white transition hover:bg-indigo-700"
          >
            <Search className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;

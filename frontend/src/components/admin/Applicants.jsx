import React, { useEffect } from "react";
import Navbar from "../shared/Navbar";
import ApplicantsTable from "./ApplicantsTable";
import axios from "axios";
import { APPLICATION_API_ENDPOINT } from "../utils/constant";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setAllApplicants } from "@/redux/applicationSlice";

const Applicants = () => {
  const { applicants } = useSelector((store) => store.applications);
  const dispatch = useDispatch();
  console.log(applicants);
  const { id } = useParams();
  useEffect(() => {
    const fetchAllApplicants = async () => {
      try {
        const res = await axios.get(
          `${APPLICATION_API_ENDPOINT}/${id}/applicants`,
          {
            withCredentials: true,
          },
        );
        if (res.data.success) {
          dispatch(setAllApplicants(res.data.job));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchAllApplicants();
  }, []);
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg shadow-gray-200/50">
          <header className="flex flex-col gap-2 border-b border-gray-100 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <p className="text-sm font-medium text-indigo-600">Hiring dashboard</p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-gray-900">
                Applicants
              </h1>
            </div>
            <span className="inline-flex w-fit items-center rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-600">
              {applicants?.applications?.length || 0} total
            </span>
          </header>
          <div className="p-3 sm:p-5">
            <ApplicantsTable />
          </div>
        </section>
      </main>
    </div>
  );
};

export default Applicants;

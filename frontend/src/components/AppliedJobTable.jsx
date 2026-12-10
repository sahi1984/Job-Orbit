import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { useSelector } from "react-redux";

const AppliedJobTable = () => {
  const { allAppliedJobs } = useSelector((store) => store.jobs);
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <Table className="min-w-[640px]">
        <TableCaption className="caption-bottom px-4 pb-4 pt-3 text-xs text-slate-500">
          A list of your applied Jobs
        </TableCaption>
        <TableHeader>
          <TableRow className="border-slate-200 bg-slate-50 hover:bg-slate-50">
            <TableHead className="h-12 px-5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Date
            </TableHead>
            <TableHead className="h-12 px-5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Job Role
            </TableHead>
            <TableHead className="h-12 px-5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Company
            </TableHead>
            <TableHead className="h-12 px-5 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
              Status
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {allAppliedJobs.length === 0 ? (
            <span>You have not applied any Jobs Yet..</span>
          ) : (
            allAppliedJobs.map((job) => {
              const status = job?.status?.toLowerCase();
              const statusColor = {
                pending: "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-50",
                accepted: "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-50",
                rejected: "border-red-200 bg-red-50 text-red-700 hover:bg-red-50",
              }[status] ?? "border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-50";

              return (
                <TableRow
                  key={job._id}
                  className="border-slate-100 hover:bg-slate-50/80"
                >
                  <TableCell className="px-5 py-4 text-sm text-slate-500">
                    {job?.createdAt.split("T")[0]}
                  </TableCell>
                  <TableCell className="px-5 py-4 text-sm font-medium text-slate-900">
                    {job?.job?.title}
                  </TableCell>
                  <TableCell className="px-5 py-4 text-sm text-slate-600">
                    {job?.job?.company?.name}
                  </TableCell>
                  <TableCell className="px-5 py-4 text-right">
                    <Badge className={`border px-2.5 py-1 ${statusColor}`}>
                      {job?.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AppliedJobTable;

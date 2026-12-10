import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Edit2, Eye, MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const AdminJobsTable = ({ input }) => {
  const navigate = useNavigate();
  const { allAdminJobs } = useSelector((store) => store.jobs);
  const normalizedInput = input.trim().toLowerCase();
  const filteredJobs = allAdminJobs.filter(
    (job) =>
      job.title?.toLowerCase().includes(normalizedInput) ||
      job?.company?.name.toLowerCase().includes(normalizedInput),
  );
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <Table className="text-sm">
        <TableCaption className="caption-bottom px-5 py-4 text-left text-xs font-medium text-gray-500 sm:px-6">
          A List of your recent posted jobs
        </TableCaption>
        <TableHeader className="bg-gray-50/80">
          <TableRow>
            <TableHead className="h-12 px-4 text-xs font-semibold uppercase tracking-wider text-gray-500 sm:px-6">
              Company Name
            </TableHead>
            <TableHead className="h-12 px-4 text-xs font-semibold uppercase tracking-wider text-gray-500 sm:px-6">
              Role
            </TableHead>
            <TableHead className="h-12 px-4 text-xs font-semibold uppercase tracking-wider text-gray-500 sm:px-6">
              Date
            </TableHead>
            <TableHead className="h-12 px-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-500 sm:px-6">
              Action
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredJobs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="py-8 text-center text-gray-500">
                {allAdminJobs.length === 0
                  ? "No Jobs"
                  : "No Jobs match your search"}
              </TableCell>
            </TableRow>
          ) : (
            filteredJobs.map((job) => (
              <TableRow key={job._id}>
                <TableCell className="px-4 py-4 font-semibold text-gray-800 sm:px-6">
                  {job?.company?.name}
                </TableCell>
                <TableCell>{job.title}</TableCell>
                <TableCell className="px-4 py-4 text-gray-500 sm:px-6">
                  {new Date(job.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell className="px-4 py-4 text-right sm:px-6">
                  <Popover>
                    <PopoverTrigger className="inline-flex size-9 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600/30">
                      <MoreHorizontal className="size-5" />
                    </PopoverTrigger>
                    <PopoverContent className="w-36 rounded-xl border border-gray-100 p-1.5 shadow-lg">
                      <div
                        onClick={() => navigate(`/admin/job/${job._id}`)}
                        className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-indigo-600"
                      >
                        <Edit2 className="size-4" />
                        <span>Edit</span>
                      </div>
                      <div
                        onClick={() =>
                          navigate(`/admin/jobs/${job?._id}/applicants`)
                        }
                      >
                        <Eye />
                        <span>Applicants</span>
                      </div>
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AdminJobsTable;

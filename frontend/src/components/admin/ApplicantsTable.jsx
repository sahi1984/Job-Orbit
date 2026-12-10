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
import { MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import axios from "axios";
import { APPLICATION_API_ENDPOINT } from "../utils/constant";
import { toast } from "sonner";
const shortListingStatus = ["Accepted", "Rejected"];
const ApplicantsTable = () => {
  const { applicants } = useSelector((store) => store.applications);
  const statusHandler = async (status, id) => {
    try {
      const res = await axios.patch(
        `${APPLICATION_API_ENDPOINT}/status/${id}/update`,
        { status },
        {
          withCredentials: true,
        },
      );
      if (res.data.success) {
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-100">
      <Table className="min-w-[760px] text-sm">
        <TableCaption className="caption-bottom px-4 py-4 text-left text-xs font-medium text-gray-500 sm:px-5">
          A list of recent applied users
        </TableCaption>
        <TableHeader className="bg-gray-50/80">
          <TableRow>
            <TableHead className="h-12 px-4 text-xs font-semibold uppercase tracking-wider text-gray-500 sm:px-5">
              Full Name
            </TableHead>
            <TableHead className="h-12 px-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Email
            </TableHead>
            <TableHead className="h-12 px-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Contact
            </TableHead>
            <TableHead className="h-12 px-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Resume
            </TableHead>
            <TableHead className="h-12 px-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Date
            </TableHead>
            <TableHead className="h-12 px-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-500 sm:px-5">
              Action
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applicants &&
            applicants?.applications?.map((item) => {
              console.log(item);
              return (
                <TableRow className="transition-colors hover:bg-indigo-50/30">
                  <TableCell className="px-4 py-4 font-semibold text-gray-800 sm:px-5">
                    {item?.applicant?.fullname}{" "}
                  </TableCell>
                  <TableCell className="px-4 py-4 text-gray-600">
                    {item?.applicant?.email}
                  </TableCell>
                  <TableCell className="px-4 py-4 text-gray-600">
                    {item?.applicant?.phoneNumber}
                  </TableCell>
                  <TableCell className="px-4 py-4 text-gray-600">
                    {item?.applicant?.profile?.resume ? (
                      <a
                        href={item?.applicant?.profile?.resume}
                        target="_blank"
                      >
                        {item?.applicant?.profile?.resumeOriginalName}{" "}
                      </a>
                    ) : (
                      "N/A"
                    )}
                  </TableCell>
                  <TableCell className="px-4 py-4 text-gray-500">
                    {item?.createdAt.split("T")[0]}
                  </TableCell>
                  <TableCell className="px-4 py-4 text-right sm:px-5">
                    <Popover>
                      <PopoverTrigger className="inline-flex size-9 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600/30">
                        <MoreHorizontal className="size-5" />
                      </PopoverTrigger>
                      <PopoverContent className="w-36 rounded-xl border border-gray-100 p-1.5 shadow-lg">
                        {shortListingStatus.map((status, index) => {
                          return (
                            <div
                              onClick={() => statusHandler(status, item?._id)}
                              key={index}
                              className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-indigo-600"
                            >
                              <span>{status}</span>
                            </div>
                          );
                        })}
                      </PopoverContent>
                    </Popover>
                  </TableCell>
                </TableRow>
              );
            })}
        </TableBody>
      </Table>
    </div>
  );
};

export default ApplicantsTable;

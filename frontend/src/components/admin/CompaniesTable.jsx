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
import { Avatar, AvatarImage } from "../ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Edit2, MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const CompaniesTable = ({ input }) => {
  const navigate = useNavigate();
  const { companies } = useSelector((store) => store.company);
  const normalizedInput = input.trim().toLowerCase();
  const filteredCompanies = companies.filter((company) =>
    company.name?.toLowerCase().includes(normalizedInput),
  );
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <Table className="text-sm">
        <TableCaption className="caption-bottom px-5 py-4 text-left text-xs font-medium text-gray-500 sm:px-6">
          A List of your recent registered companies
        </TableCaption>
        <TableHeader className="bg-gray-50/80">
          <TableRow>
            <TableHead className="h-12 px-4 text-xs font-semibold uppercase tracking-wider text-gray-500 sm:px-6">
              Logo
            </TableHead>
            <TableHead className="h-12 px-4 text-xs font-semibold uppercase tracking-wider text-gray-500 sm:px-6">
              Name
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
          {filteredCompanies.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="py-8 text-center text-gray-500">
                {companies.length === 0
                  ? "No Companies"
                  : "No companies match your search"}
              </TableCell>
            </TableRow>
          ) : (
            filteredCompanies.map((company) => (
              <TableRow key={company._id}>
                <TableCell className="px-4 py-4 sm:px-6">
                  <Avatar className="size-10 rounded-xl border border-gray-100 bg-white p-1 shadow-sm">
                    <AvatarImage
                      src={company.logo}
                      alt={`${company.name} logo`}
                    />
                  </Avatar>
                </TableCell>
                <TableCell className="px-4 py-4 font-semibold text-gray-800 sm:px-6">
                  {company.name}
                </TableCell>
                <TableCell className="px-4 py-4 text-gray-500 sm:px-6">
                  {new Date(company.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell className="px-4 py-4 text-right sm:px-6">
                  <Popover>
                    <PopoverTrigger className="inline-flex size-9 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600/30">
                      <MoreHorizontal className="size-5" />
                    </PopoverTrigger>
                    <PopoverContent className="w-36 rounded-xl border border-gray-100 p-1.5 shadow-lg">
                      <div
                        onClick={() =>
                          navigate(`/admin/companies/${company._id}`)
                        }
                        className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-indigo-600"
                      >
                        <Edit2 className="size-4" />
                        <span>Edit</span>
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

export default CompaniesTable;

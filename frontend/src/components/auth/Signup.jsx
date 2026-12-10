import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import { USER_API_ENDPOINT } from "../utils/constant";
import { toast } from "sonner";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";
import { Loader2 } from "lucide-react";
const Signup = () => {
  const dispatch = useDispatch();
  const { loading, user } = useSelector((store) => store.auth);
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "",
    file: "",
  });
  const navigate = useNavigate();
  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const changeFileHanlder = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  };
  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, []);
  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("password", input.password);
    formData.append("role", input.role);
    if (input.file) {
      formData.append("file", input.file);
    }
    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_ENDPOINT}/register`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        navigate("/login");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    } finally {
      dispatch(setLoading(false));
    }
  };
  return (
    <div>
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <form
          onSubmit={submitHandler}
          className="mx-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50 sm:p-8"
        >
          <h1 className="mb-6 text-2xl font-bold tracking-tight text-slate-900">Sign Up</h1>
          <div className="space-y-3">
            <div className="space-y-1">
              <Label
                htmlFor="fullname"
                className="text-sm font-medium text-slate-700"
              >
                Full Name
              </Label>
              <Input
                name="fullname"
                id="fullname"
                type="text"
                value={input.fullname}
                onChange={changeEventHandler}
                placeholder="patel"
                className="h-11 rounded-xl border-slate-200 px-3 focus-visible:ring-indigo-500"
              />
            </div>
            <div className="space-y-1">
              <Label
                htmlFor="email"
                className="text-sm font-medium text-slate-700"
              >
                Email
              </Label>
              <Input
                autoComplete="email"
                name="email"
                id="email"
                type="email"
                value={input.email}
                onChange={changeEventHandler}
                placeholder="patel@gmail.com"
                className="h-11 rounded-xl border-slate-200 px-3 focus-visible:ring-indigo-500"
              />
            </div>
            <div className="space-y-1">
              <Label
                htmlFor="phone"
                className="text-sm font-medium text-slate-700"
              >
                Phone Number
              </Label>
              <Input
                value={input.phoneNumber}
                onChange={changeEventHandler}
                name="phoneNumber"
                id="phone"
                type="tel"
                placeholder="1234567890"
                className="h-11 rounded-xl border-slate-200 px-3 focus-visible:ring-indigo-500"
              />
            </div>
            <div className="space-y-1">
              <Label
                htmlFor="password"
                className="text-sm font-medium text-slate-700"
              >
                Password
              </Label>
              <Input
                autoComplete="new-password"
                value={input.password}
                onChange={changeEventHandler}
                name="password"
                id="password"
                type="password"
                placeholder="Enter password"
                className="h-11 rounded-xl border-slate-200 px-3 focus-visible:ring-indigo-500"
              />
            </div>
          </div>
          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <fieldset className="flex items-center gap-4">
              <legend className="sr-only">I am signing up as</legend>
              <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                <Input
                  type="radio"
                  name="role"
                  checked={input.role === "student"}
                  onChange={changeEventHandler}
                  value="student"
                  className="h-4 w-4 cursor-pointer accent-indigo-600"
                />
                Student
              </label>
              <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                <Input
                  type="radio"
                  checked={input.role === "recruiter"}
                  onChange={changeEventHandler}
                  name="role"
                  value="recruiter"
                  className="h-4 w-4 cursor-pointer accent-indigo-600"
                />
                Recruiter
              </label>
            </fieldset>
            <div className="flex min-w-0 items-center gap-2 sm:w-[52%]">
              <Label
                htmlFor="profile"
                className="shrink-0 text-sm font-medium text-slate-700"
              >
                Profile
              </Label>
              <Input
                id="profile"
                onChange={changeFileHanlder}
                type="file"
                accept="image/*"
                className="h-11 min-w-0 cursor-pointer rounded-xl border-slate-200 py-2 text-sm file:mr-2 file:border-0 file:bg-transparent file:font-medium"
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
              className="mt-10 h-11 w-full rounded-xl bg-indigo-600 font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              Signup
            </Button>
          )}
          <span className="text-sm">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-700">
              Login
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
};

export default Signup;

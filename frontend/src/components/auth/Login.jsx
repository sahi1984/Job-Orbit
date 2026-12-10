import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import axios from "axios";
import { USER_API_ENDPOINT } from "../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "@/redux/authSlice";
import { Loader2 } from "lucide-react";
const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, user } = useSelector((store) => store.auth);
  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "",
  });
  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_ENDPOINT}/login`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(res.data.user));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      // toast.error(error.response.data.message);
    } finally {
      dispatch(setLoading(false));
    }
  };
  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, []);
  return (
    <div>
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <form
          onSubmit={submitHandler}
          className="mx-auto w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50 sm:p-8"
        >
          <h1 className="mb-6 text-2xl font-bold tracking-tight text-slate-900">Login</h1>
          <div className="space-y-3">
            <div className="space-y-1">
              <Label
                htmlFor="email"
                className="text-sm font-medium text-slate-700"
              >
                Email
              </Label>
              <Input
                autoComplete="email"
                id="email"
                value={input.email}
                onChange={changeEventHandler}
                type="email"
                name="email"
                placeholder="patel@gmail.com"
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
                autoComplete="current-password"
                name="password"
                value={input.password}
                onChange={changeEventHandler}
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
              Login
            </Button>
          )}
          <span className="text-sm">
            Don't have an account?{" "}
            <Link to="/signup" className="font-medium text-indigo-600 hover:text-indigo-700">
              Signup
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
};

export default Login;

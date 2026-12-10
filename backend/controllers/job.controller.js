import { Job } from "../models/job.model.js";
// post jOB FOR Recruiter
export const postJob = async (req, res) => {
  let success = false;
  try {
    const {
      title,
      description,
      requirements,
      salary,
      location,
      jobType,
      experience,
      position,
      companyId,
    } = req.body;
    const userId = req.id;
    if (
      !title ||
      !description ||
      !requirements ||
      !salary ||
      !location ||
      !jobType ||
      !experience ||
      !position ||
      !companyId
    ) {
      return res.status(400).json({
        message: "Something is missing.",
        success,
      });
    }
    const job = await Job.create({
      title,
      description,
      requirements: requirements.split(","),
      salary: Number(salary),
      location,
      jobType,
      experienceLevel: Number(experience),
      position,
      company: companyId,
      createdBy: userId,
    });
    success = true;
    return res.status(201).json({
      message: "New Job Created Successfully",
      success,
      job,
    });
  } catch (error) {
    console.log(error);
  }
};
// This get all jobs will be for students
export const getAllJobs = async (req, res) => {
  let success = false;
  try {
    const keyword = req.query.keyword || "";
    const query = {
      // or means at least one condition must hold.. title or description or both
      $or: [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
      ],
    };
    // we will use populate here..
    const jobs = await Job.find(query)
      .populate("company")
      .sort({ createdAt: -1 });
    success = true;
    if (!jobs) {
      return res.status(404).json({
        message: "Jobs Not Found",
        success,
      });
    }
    return res.status(200).json({
      jobs,
      success,
    });
  } catch (error) {
    console.log(error);
  }
};
// This get job by id will be for student
export const getJobById = async (req, res) => {
  let success = false;
  try {
    const jobId = req.params.id;
    const job = await Job.findById(jobId)
      .populate("company")
      .populate({
        path: "applications",
        populate: { path: "applicant" },
      });
    if (!job) {
      return res.status(404).json({
        message: "Job Not Found",
        success,
      });
    }
    success = true;
    return res.status(200).json({
      job,
      success,
    });
  } catch (error) {
    console.log(error);
  }
};
// This will give all jobs created by that recruiter
export const getAdminJobs = async (req, res) => {
  let success = false;
  try {
    const adminId = req.id;
    const jobs = await Job.find({ createdBy: adminId }).populate("company");
    if (!jobs) {
      return res.status(404).json({
        message: "Jobs Not Found",
        success,
      });
    }
    success = true;
    return res.status(200).json({
      jobs,
      success,
    });
  } catch (error) {
    console.log(error);
  }
};

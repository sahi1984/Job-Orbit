import { Application } from "../models/application.model.js";
import { Job } from "../models/job.model.js";

export const applyJob = async (req, res) => {
  let success = false;
  try {
    const userId = req.id;
    const jobId = req.params.id;
    if (!jobId) {
      return res.status(400).json({
        message: "Job ID is required",
        success,
      });
    }
    // Check if user has already applied for the job, he cannot apply again
    const existingApplication = await Application.findOne({
      job: jobId,
      applicant: userId,
    });
    if (existingApplication) {
      return res.status(400).json({
        message: "Already Applied for this Job",
        success,
      });
    }
    // Check if the job exists or not
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        message: "Job Not Found",
        success,
      });
    }
    // Create a new Application
    const newApplication = await Application.create({
      job: jobId,
      applicant: userId,
    });
    job.applications.push(newApplication._id);
    await job.save();
    success = true;
    return res.status(201).json({
      message: "Job Applied Successfully",
      success,
    });
  } catch (error) {
    console.log(error);
  }
};
// Student can get all jobs appplied by me..
export const getAppliedJobs = async (req, res) => {
  try {
    let success = false;
    const userId = req.id;
    const applications = await Application.find({ applicant: userId })
      .sort({
        createdAt: -1,
      })
      .populate({
        path: "job",
        populate: {
          path: "company",
        },
      });
    if (!applications) {
      return res.status(404).json({
        message: "No Applications",
        success,
      });
    }
    success = true;
    return res.status(200).json({
      applications,
      success,
    });
  } catch (error) {
    console.log(error);
  }
};
// Recruiter can get applicants for the job posted..
export const getApplicants = async (req, res) => {
  try {
    let success = false;
    const jobId = req.params.id;
    const job = await Job.findById(jobId).populate({
      path: "applications",
      options: { sort: { createdAt: -1 } },
      populate: {
        path: "applicant",
      },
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
// Recruiter will accept or reject the appplication of student
export const updateStatus = async (req, res) => {
  try {
    let success = false;
    const { status } = req.body;
    const applicationId = req.params.id;
    if (!status) {
      return res.status(400).json({
        message: "Status is required",
        success,
      });
    }
    // find the application by application id
    const application = await Application.findById(applicationId);
    if (!application) {
      return res.status(404).json({
        message: "Application not found",
        success,
      });
    }
    // Update the status
    application.status = status.toLowerCase();
    await application.save();
    success = true;
    return res.status(200).json({
      message: "Status updated successfully",
      success,
    });
  } catch (error) {
    console.log(error);
  }
};

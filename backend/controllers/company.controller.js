import { Company } from "../models/company.model.js";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";
export const registerCompany = async (req, res) => {
  let success = false;
  try {
    const { companyName } = req.body;
    if (!companyName) {
      return res.status(400).json({
        message: "Company name is required",
        success,
      });
    }
    let company = await Company.findOne({ name: companyName });
    // comapny name must be unique, so make sure it already not exists
    if (company) {
      return res.status(400).json({
        message: "You cannot register same company",
        success,
      });
    }
    company = await Company.create({
      name: companyName,
      userId: req.id,
    });
    success = true;
    return res.status(201).json({
      message: "Company registered successfully",
      company,
      success,
    });
  } catch (error) {
    console.log(error);
  }
};

export const getCompany = async (req, res) => {
  try {
    let success = false;
    // user id of logged in recruiter
    const userId = req.id;
    const companies = await Company.find({ userId });
    if (!companies) {
      return res.status(404).json({
        message: "Companies not found",
        success,
      });
    }
    success = true;
    return res.status(200).json({
      message: "Fetched all companies",
      success,
      companies,
    });
  } catch (error) {
    console.log(error);
  }
};

// get company by id
export const getCompanyById = async (req, res) => {
  let success = false;
  try {
    const companyId = req.params.id;
    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).json({
        message: "Company not found",
        success,
      });
    }
    success = true;
    return res.status(200).json({
      company,
      success,
    });
  } catch (error) {
    console.log(error);
  }
};
export const updateCompany = async (req, res) => {
  let success = false;
  try {
    const { name, description, website, location } = req.body;
    const file = req.file;
    let cloudResponse;
    if (file) {
      const fileUri = getDataUri(file);
      cloudResponse = await cloudinary.uploader.upload(fileUri.content);
    }
    let logo;
    if (cloudResponse) {
      logo = cloudResponse.secure_url;
    }
    const updateData = { name, description, website, location, logo };
    const company = await Company.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    });
    if (!company) {
      return res.status(404).json({
        message: "Company not found",
        success,
      });
    }
    success = true;
    return res.status(200).json({
      message: "Company info updated",
      success,
    });
  } catch (error) {
    console.log(error);
  }
};

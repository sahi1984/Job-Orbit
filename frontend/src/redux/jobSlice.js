import { createSlice } from "@reduxjs/toolkit";

const jobSlice = createSlice({
  name: "job",
  initialState: {
    allJobs: [],
    allAdminJobs: [],
    allAppliedJobs: [],
    searchedQuery: [],
  },
  reducers: {
    setAllJobs: (state, action) => {
      state.allJobs = action.payload;
    },
    updateJob: (state, action) => {
      const updatedJob = action.payload;
      const updatedJobId = updatedJob._id;
      state.allJobs = state.allJobs.map((job) => {
        if (job._id === updatedJobId) {
          return updatedJob;
        }
        return job;
      });
    },
    setAllAdminJobs: (state, action) => {
      state.allAdminJobs = action.payload;
    },
    setAllAppliedJobs: (state, action) => {
      state.allAppliedJobs = action.payload;
    },
    setSearchedQuery: (state, action) => {
      state.searchedQuery = action.payload;
    },
  },
});
export const {
  setAllJobs,
  updateJob,
  setAllAdminJobs,
  setAllAppliedJobs,
  setSearchedQuery,
} = jobSlice.actions;
export default jobSlice.reducer;

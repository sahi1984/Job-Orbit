export const USER_API_ENDPOINT = "http://localhost:3000/api/v1/user";
export const JOB_API_ENDPOINT = "http://localhost:3000/api/v1/job";
export const APPLICATION_API_ENDPOINT =
  "http://localhost:3000/api/v1/application";
export const COMPANY_API_ENDPOINT = "http://localhost:3000/api/v1/company";
export const getDaysAgo = (date) => {
  const days = Math.floor(
    (new Date() - new Date(date)) / (1000 * 60 * 60 * 24),
  );

  if (days === 0) return "Today";
  if (days === 1) return "1 day ago";

  return `${days} days ago`;
};

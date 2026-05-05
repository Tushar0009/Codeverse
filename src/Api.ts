import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "/api",
});

export const executeCode = async (
  language: string,
  source_code: string,
  input: string,
) => {
  // You can get api key from https://www.jdoodle.com/
  const response = await axiosInstance.post("/execute", {
    clientId: "",
    clientSecret: "",
    script: source_code,
    language: language,
    stdin: input,
  });
  return response.data;
};

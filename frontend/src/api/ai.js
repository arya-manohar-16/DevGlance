import axiosInstance from "../lib/axios";

export const aiApi = {
  ask: async ({ problem, message, history, code, language }) => {
    const response = await axiosInstance.post("/ai/ask", {
      problem,
      message,
      history,
      code,
      language,
    });
    return response.data;
  },
};

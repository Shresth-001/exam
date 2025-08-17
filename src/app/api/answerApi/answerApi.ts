import axios from "axios";

export const sendAnswerApi = async (answers: Record<number, string>) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  try {
    const response = await axios.post(`${API_URL}/api/answerApi`, {answers}, {
      headers: {
        "Content-Type": "application/json",
        //   Authorization: "Bearer " + localStorage.getItem("token"),
      },
    });
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

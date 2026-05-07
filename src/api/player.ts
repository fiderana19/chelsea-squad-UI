import { axiosInstance } from "./Config";

const PlayerAPIUrl = `${import.meta.env.VITE_BASE_URL}/player`;

export const getAllAudience = async () => {
  return await axiosInstance.get(`${PlayerAPIUrl}/all`);
}

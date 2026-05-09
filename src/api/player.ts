import { axiosInstance } from "./Config";

const PlayerAPIUrl = `/api/player`;

export const getAllAudience = async () => {
  return await axiosInstance.get(`${PlayerAPIUrl}/all`);
}

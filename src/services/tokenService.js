import api from "./api";

export const generateToken = (data) => {
    return api.post("/token/generate", data);
};
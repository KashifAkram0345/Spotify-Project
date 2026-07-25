import { api } from "./api";

export const musicService = {
  upload: ({ title, album, file }) => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("album", album);
    formData.append("music", file);
    return api.post("/music/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};

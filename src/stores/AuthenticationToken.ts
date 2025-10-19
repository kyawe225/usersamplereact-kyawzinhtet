import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createJSONStorage } from "zustand/middleware";
import type { AuthTokenDto } from "../models/AuthTokenDto";

const tokenStore = create<AuthTokenDto>()(
  persist(
    (set, get) => ({
      accessToken: "",
      refreshToken: "",
    }),
    {
      name: "food-storage", // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    },
  ),
);

export default tokenStore;

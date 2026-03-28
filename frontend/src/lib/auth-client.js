import { createAuthClient } from "better-auth/react"

export const authClient = createAuthClient({
    baseURL: import.meta.env.VITE_BACKEND_URL || "http://localhost:9008"
})

export const { signIn, signUp, useSession, signOut, updateUser } = authClient;

import { LoginResult } from "../types/types";
import { fetchPost } from "./fetchService";
export const loginUser = async (email: string, password: string): Promise<LoginResult> => fetchPost<LoginResult>("/api/login", { email, password });
export const signupUser = async (name: string, email: string, password: string): Promise<LoginResult> => fetchPost<LoginResult>("/api/login", { name, email, password });


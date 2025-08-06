import { LoginError } from "../types/types";


const validateName = (name: string): Partial<LoginError> => {
    if (!name) {
        return { name: "Full name is required" };
    }
    if (name.trim().length < 2) {
        return { name: "Full name must be at least 2 characters" };
    }
    return {};
};
const validateEmail = (email: string): Partial<LoginError> => {
    if (!email) {
        return { email: "Email is required" };
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
        return { email: "Please enter a valid email address" };
    }
    return {};
};

const validatePassword = (password: string): Partial<LoginError> => {
    if (!password) {
        return { password: "Password is required" };
    }
    if (password.length < 8) {
        return { password: "Password must be at least 8 characters" };
    }
    return {};
};

const validateConfirmPassword = (
    password: string,
    confirmPassword: string
): Partial<LoginError> => {
    if (!confirmPassword) {
        return { confirmPassword: "Please confirm your password" };
    }
    if (confirmPassword !== password) {
        return { confirmPassword: "Passwords do not match" };
    }
    return {};
};

export const validateLogin = (email: string, password: string): LoginError => {

    return {
        ...validateEmail(email),
        ...validatePassword(password)
    }
};

export const hasLoginErrors = (validationErrors: LoginError) => Object.keys(validationErrors).length > 0


export const validateSignup = (
    name: string,
    email: string,
    password: string,
    confirmPassword: string
): LoginError => {
    return {
        ...validateName(name),
        ...validateEmail(email),
        ...validatePassword(password),
        ...validateConfirmPassword(password, confirmPassword),
    };
};

export const hasSignupErrors = (validationErrors: LoginError): boolean =>
    Object.keys(validationErrors).length > 0;
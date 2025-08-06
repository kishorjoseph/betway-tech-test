"use client";
import React, { useState } from "react";
import Link from "next/link";
import "../styles/LoginModal.css";
import { LoginError, LoginModalProps } from "../lib/types/types";

import { signupUser } from "../lib/services/authService";
import { hasSignupErrors, validateSignup } from "../lib/utils/validateLogin";
import Visible from "./Visible";

export default function SignUpModal({ onClose, onUpdateResult }: LoginModalProps) {
	const [name, setName] = useState<string>("");
	const [email, setEmail] = useState<string>("");
	const [password, setPassword] = useState<string>("");
	const [confirmPassword, setConfirmPassword] = useState<string>("");
	const [errors, setErrors] = useState<LoginError>({});

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		const validationErrors = validateSignup(name, email, password, confirmPassword);
		setErrors(validationErrors);
		if (hasSignupErrors(validationErrors)) return;
		try {
			const signupResult = await signupUser(name, email, password);
			onUpdateResult(signupResult);
			console.log(`Account created for: ${signupResult.name}`);
			onClose();
		} catch (e) {
			setErrors({ email: "Unable to create user" });
		}
	};

	return (
		<div className="modal-overlay">
			<div className="modal-content">
				<button onClick={onClose} className="close-btn">
					✕
				</button>
				<h2 className="modal-title">Sign Up</h2>
				<p className="modal-subtitle">
					Already have an account?{" "}
					<Link href="#" className="register-link">
						Login here
					</Link>
				</p>
				<form className="login-form">
					<input
						type="text"
						placeholder="Full Name"
						className="input"
						value={name}
						onChange={(e) => setName(e.target.value)}
					/>
					<Visible when={!!errors.name}>
						<div className="error-text">{errors.name}</div>
					</Visible>

					<input
						type="email"
						placeholder="Email"
						className="input"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
					/>
					<Visible when={!!errors.email}>
						<div className="error-text">{errors.email}</div>
					</Visible>

					<input
						type="password"
						placeholder="Password"
						className="input"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
					/>
					<Visible when={!!errors.password}>
						<div className="error-text">{errors.password}</div>
					</Visible>

					<input
						type="password"
						placeholder="Confirm Password"
						className="input"
						value={confirmPassword}
						onChange={(e) => setConfirmPassword(e.target.value)}
					/>
					<Visible when={!!errors.confirmPassword}>
						<div className="error-text">{errors.confirmPassword}</div>
					</Visible>

					<button type="submit" className="login-submit" onClick={handleSubmit}>
						Sign Up
					</button>
				</form>
			</div>
		</div>
	);
}

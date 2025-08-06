"use client";
import React, { useEffect, useState } from "react";
import "../styles/LoginModal.css";
import Link from "next/link";
import { LoginError, LoginModalProps, LoginUIText } from "../lib/types/types";
import { hasLoginErrors, validateLogin } from "../lib/utils/validateLogin";
import { loginUser } from "../lib/services/authService";
import { fetchLoginUIText } from "../lib/services/getLoginModalTextService";
import Visible from "./Visible";

export default function LoginModal({ onClose, onUpdateResult }: LoginModalProps) {
	const [email, setEmail] = useState<string>("");
	const [password, setPassword] = useState<string>("");
	const [errors, setErrors] = useState<LoginError>({});
	const [uiText, setUiText] = useState<LoginUIText | null>(null);

	useEffect(() => {
		const loadUIText = async () => {
			try {
				const data = await fetchLoginUIText();
				setUiText(data);
			} catch (e) {
				console.error("Failed to load login modal text", e);
			}
		};
		loadUIText();
	}, []);
	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		const validationErrors = validateLogin(email, password);
		setErrors(validationErrors);
		if (hasLoginErrors(validationErrors)) return;
		try {
			const loginResult = await loginUser(email, password);
			onUpdateResult(loginResult);
			console.log(`Welcome, ${loginResult.name}`);
			onClose();
		} catch (e) {
			setErrors({ email: "Invalid email/password" });
		}
	};
	if (!uiText) return null;
	return (
		<div className="modal-overlay">
			<div className="modal-content">
				<button onClick={onClose} className="close-btn">
					✕
				</button>
				<h2 className="modal-title">{uiText.title}</h2>
				<p className="modal-subtitle">
					{uiText.subtitle}{" "}
					<Link href="#" className="register-link">
						{uiText.registerLinkText}
					</Link>
				</p>
				<form className="login-form">
					<input
						type="text"
						placeholder={uiText.usernamePlaceholder}
						className="input"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
					/>
					<Visible when={!!errors.email}>
						<div className="error-text">{errors.email}</div>
					</Visible>

					<input
						type="password"
						placeholder={uiText.passwordPlaceholder}
						className="input"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
					/>
					<Visible when={!!errors.password}>
						<div className="error-text">{errors.password}</div>
					</Visible>

					<button type="submit" className="login-submit" onClick={handleSubmit}>
						{uiText.loginButtonText}
					</button>
					<p className="forgot-link">
						<Link href="#" className="forgot-link">
							{uiText.forgotLinkText}
						</Link>
					</p>
				</form>
			</div>
		</div>
	);
}

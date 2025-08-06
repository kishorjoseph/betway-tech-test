"use client";
import React, { useState } from "react";

import "../styles/Header.css";
import LoginModal from "./LoginModal";
import NavBar from "./NavBar";
import { HeaderProps, LoginResult } from "../lib/types/types";
import SignUpModal from "./SignUpModal";
import Visible from "./Visible";

export default function Header({ active, onChange }: HeaderProps) {
	const [showLogin, setShowLogin] = useState(false);
	const [showSignUp, setShowSignUp] = useState(false);
	const [result, setResult] = useState<LoginResult | null>(null);
	const handleShowLoginModal = () => {
		if (!result) {
			setShowLogin(true);
		} else {
			console.log(`Logging out, ${result.name}`);
			setResult(null);
		}
	};

	return (
		<header className="header">
			<div className="top-bar">
				<div className="logo">
					<img
						src="https://betway.com/doc-centre/assets/betway-logo-white-sml.png"
						alt="Betway Logo"
						className="logo-image"
					/>
				</div>
				<div className="buttons">
					<button className="login-btn" onClick={handleShowLoginModal}>
						{!result ? "Login" : "Logout"}
					</button>
					<button
						type="button"
						className="signup-btn"
						onClick={() => setShowSignUp(true)}
						disabled={!!result}>
						Sign up
					</button>
				</div>
			</div>
			<NavBar active={active} onChange={onChange} />
			<Visible when={showLogin}>
				<LoginModal
					onClose={() => setShowLogin(false)}
					onUpdateResult={setResult}
				/>
			</Visible>
			<Visible when={showSignUp}>
				<SignUpModal
					onClose={() => setShowSignUp(false)}
					onUpdateResult={setResult}
				/>
			</Visible>
		</header>
	);
}

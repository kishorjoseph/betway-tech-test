"use client";
import React, { useState } from "react";
import "../styles/NavBar.css";
import { NavBarProps } from "../lib/types/types";

const navItems = ["sports", "live & real", "casino", "esports", "vegas"];

const colorClassMap: Record<string, string> = {
	sports: "green-underline",
	"live & real": "red-underline",
	casino: "orange-underline",
	esports: "blue-underline",
	vegas: "yellow-underline",
};
export default function NavBar({ active, onChange }: NavBarProps) {
	return (
		<nav className="nav-bar">
			{navItems.map((item) => (
				<span
					key={item}
					className={`nav-item ${active === item ? `active ${colorClassMap[item]}` : ""}`}
					onClick={() => onChange(item)}>
					{item}
				</span>
			))}
		</nav>
	);
}

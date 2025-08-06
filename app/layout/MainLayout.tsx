"use client";
import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function MainLayout({ children }: { children: React.ReactNode }) {
	const [activeTab, setActiveTab] = useState<string>("");

	return (
		<>
			<Header active={activeTab} onChange={setActiveTab} />
			<main>{children}</main>
			<Footer active={activeTab} />
		</>
	);
}

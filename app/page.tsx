import React from "react";
import "./styles/page.css";
import MainLayout from "./layout/MainLayout";

export default function HomePage() {
	return (
		<MainLayout>
			<section className="main-section">
				<img
					src="https://cdn.betwaygroup.com/medusa-production/1001/the-hunch-mobile.webp"
					alt="Promotional character"
					className="promo-image"
				/>
			</section>
		</MainLayout>
	);
}

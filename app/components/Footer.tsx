import React, { useEffect, useState } from "react";
import "../styles/Footer.css";
import { FooterProps, FooterText } from "../lib/types/types";
import { getFooterText } from "../lib/services/getFooterTextService";

const colorClassMap: Record<string, string> = {
	sports: "green-bg",
	"live & real": "red-bg",
	casino: "orange-bg",
	esports: "blue-bg",
	vegas: "yellow-bg",
};
export default function Footer({ active }: FooterProps) {
	const btnColorClass = colorClassMap[active] || "green-bg";
	const [footerText, setFooterText] = useState<FooterText | null>(null);

	useEffect(() => {
		getFooterText()
			.then(setFooterText)
			.catch((err) => console.error("Failed to fetch footer text", err));
	}, []);

	if (!footerText) return null;

	return (
		<footer className="footer">
			<div className="promo-text">{footerText.promoText}</div>
			<div className="promo-offer">{footerText.promoOffer}</div>
			<button className={`join-btn ${btnColorClass}`}>
				{footerText.joinButtonText}
			</button>
		</footer>
	);
}

import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import Footer from "../../components/Footer";
import { getFooterText } from "../../lib/services/getFooterTextService";
import { FooterText } from "../../lib/types/types";

jest.mock("../../lib/services/getFooterTextService");

const mockFooterText: FooterText = {
	promoText: "Join now and get 100% bonus!",
	promoOffer: "Limited-time offer.",
	joinButtonText: "Join Now",
};

describe("Footer Component", () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it("renders nothing while loading", () => {
		(getFooterText as jest.Mock).mockReturnValue(new Promise(() => {}));
		const { container } = render(<Footer active="sports" />);
		expect(container).toBeEmptyDOMElement();
	});

	it("renders footer text after fetching data", async () => {
		(getFooterText as jest.Mock).mockResolvedValue(mockFooterText);

		render(<Footer active="sports" />);

		expect(await screen.findByText(mockFooterText.promoText)).toBeInTheDocument();
		expect(screen.getByText(mockFooterText.promoOffer)).toBeInTheDocument();
		expect(screen.getByText(mockFooterText.joinButtonText)).toBeInTheDocument();
	});

	it("applies correct color class based on 'active' prop", async () => {
		(getFooterText as jest.Mock).mockResolvedValue(mockFooterText);

		render(<Footer active="esports" />);

		const button = await screen.findByRole("button", { name: /join now/i });
		expect(button).toHaveClass("blue-bg");
	});

	it("defaults to green-bg if active prop is unknown", async () => {
		(getFooterText as jest.Mock).mockResolvedValue(mockFooterText);

		render(<Footer active="unknown" />);

		const button = await screen.findByRole("button", { name: /join now/i });
		expect(button).toHaveClass("green-bg");
	});

	it("logs error on fetch failure", async () => {
		const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
		(getFooterText as jest.Mock).mockRejectedValue(new Error("Fetch error"));

		render(<Footer active="sports" />);

		await waitFor(() => {
			expect(errorSpy).toHaveBeenCalledWith(
				"Failed to fetch footer text",
				expect.any(Error)
			);
		});

		errorSpy.mockRestore();
	});
});

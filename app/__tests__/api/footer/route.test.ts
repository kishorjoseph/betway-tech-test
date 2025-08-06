
import { GET } from "../../../api/footer/route";

jest.mock("next/server", () => ({
  NextResponse: {
    json: (data: any, init?: any) => ({
      status: init?.status ?? 200,
      json: async () => data,
    }),
  },
}));

describe("GET /api/promo", () => {
  test("returns promo text with status 200", async () => {
    const res: any = await GET();
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json).toEqual({
      promoText: "SPORTS NEW CUSTOMER OFFER",
      promoOffer: "Get up to €10 in Free Bets",
      joinButtonText: "Join Now",
    });
  });
});

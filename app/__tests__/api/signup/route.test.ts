
import { POST } from "../../../api/signup/route";


jest.mock("next/server", () => ({
  NextResponse: {
    json: (data: any, init?: any) => ({
      status: init?.status ?? 200,
      json: async () => data,
    }),
  },
}));

jest.mock("uuid", () => ({
  v4: jest.fn(() => "mocked-uuid"),
}));

describe("POST /api/signup", () => {
  const createRequest = (body: any) => ({
    json: async () => body,
  });

  test("returns 200 and account info for valid request", async () => {
    const req = createRequest({
      name: "John",
      email: "john@example.com",
      password: "secret123",
    });

    const res: any = await POST(req as any);
    const json = await res.json();

    expect(json).toEqual({
      accountId: "mocked-uuid",
      accountStatus: "created",
      name: "John Doe",
      registeredCountry: "GBR",
    });
    expect(res.status).toBe(200);
  });

  test("returns 400 if required fields are missing", async () => {
    const req = createRequest({
      email: "john@example.com",
    });

    const res: any = await POST(req as any);
    const json = await res.json();

    expect(json).toEqual({
      error: "Fields missing: name, email, and password",
    });
    expect(res.status).toBe(400);
  });

  test("returns 400 on invalid JSON or thrown error", async () => {
    const badReq = {
      json: async () => {
        throw new Error("bad json");
      },
    };

    const res: any = await POST(badReq as any);
    const json = await res.json();

    expect(json).toEqual({ error: "Invalid request" });
    expect(res.status).toBe(400);
  });
});

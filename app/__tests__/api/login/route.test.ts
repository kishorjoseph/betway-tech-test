
import { POST } from "../../../api/login/route";
import { NextResponse } from "next/server";

global.fetch = jest.fn();

jest.mock("next/server", () => {
    return {
      NextResponse: {
        json: (data: any, init?: any) => ({
          status: init?.status ?? 200,
          json: async () => data,
        }),
      },
    };
  });

describe("POST /api/sign-in", () => {
  const mockFetch = fetch as jest.Mock;

  const createRequest = (body: any) => ({
    json: async () => body,
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("returns data on successful login", async () => {
    const mockData = { name: "John Doe", token: "abc123" };
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    const req = createRequest({ email: "john@example.com", password: "123456" });
    const res = (await POST(req as any)) as NextResponse;
    const json = await res.json();

    expect(mockFetch).toHaveBeenCalledWith(
      "https://fn-uks-dev-eng-fe-mock-svc.azurewebsites.net/api/sign-in",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        mode: "cors",
        body: JSON.stringify({ email: "john@example.com", password: "123456" }),
      })
    );

    expect(json).toEqual(mockData);
    expect(res.status).toBe(200);
  });

  test("returns error json when login fails", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 401,
      json: async () => ({ message: "Unauthorized" }),
    });

    const req = createRequest({ email: "wrong@example.com", password: "badpass" });
    const res = (await POST(req as any)) as NextResponse;
    const json = await res.json();

    expect(json).toEqual({ error: "Login failed" });
    expect(res.status).toBe(401);
  });

});

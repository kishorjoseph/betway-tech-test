
import { GET } from "../../../api/login-text/route"

jest.mock("next/server", () => ({
  NextResponse: {
    json: (data: any, init?: any) => ({
      status: init?.status ?? 200,
      json: async () => data,
    }),
  },
}));

describe("GET /api/login-text", () => {
  test("returns login UI text with status 200", async () => {
    const res: any = await GET();
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json).toEqual({
      title: "Login",
      subtitle: "New customer?",
      registerLinkText: "Register here",
      usernamePlaceholder: "Username",
      passwordPlaceholder: "Password",
      loginButtonText: "Login",
      forgotLinkText: "Forgot Username/Password",
    });
  });
});


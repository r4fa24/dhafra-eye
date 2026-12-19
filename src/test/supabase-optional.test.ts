import { isSupabaseConfigured } from "../lib/supabase-config";
import { trackEvent } from "../components/dhafra/analytics";

const { from } = vi.hoisted(() => ({ from: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { from } }));

describe("optional Supabase configuration", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("is unavailable when URL and publishable key are missing", () => {
    vi.stubEnv("VITE_SUPABASE_URL", "");
    vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", "");
    vi.stubEnv("SUPABASE_URL", "");
    vi.stubEnv("SUPABASE_PUBLISHABLE_KEY", "");

    expect(isSupabaseConfigured()).toBe(false);
  });

  it("skips analytics without touching the Supabase client when configuration is missing", () => {
    vi.stubEnv("VITE_SUPABASE_URL", "");
    vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", "");
    vi.stubEnv("SUPABASE_URL", "");
    vi.stubEnv("SUPABASE_PUBLISHABLE_KEY", "");

    expect(() => trackEvent("event_view", "event", "festival")).not.toThrow();
    expect(from).not.toHaveBeenCalled();
  });

  it("is available when the public URL and publishable key are configured", () => {
    vi.stubEnv("VITE_SUPABASE_URL", "https://project.example");
    vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_test");

    expect(isSupabaseConfigured()).toBe(true);
  });

  it("uses the Supabase client when configuration is available", () => {
    const insert = vi.fn().mockResolvedValue({ error: null });
    from.mockReturnValue({ insert });
    vi.stubEnv("VITE_SUPABASE_URL", "https://project.example");
    vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_test");

    trackEvent("event_view", "event", "festival");

    expect(from).toHaveBeenCalledWith("app_events");
    expect(insert).toHaveBeenCalledWith(
      expect.objectContaining({
        event_type: "event_view",
        target_kind: "event",
        target_id: "festival",
      }),
    );
  });
});

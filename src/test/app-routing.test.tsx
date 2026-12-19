import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("keeps the portal, visitor application, and government dashboard routes distinct", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const paths = [
      "/",
      "/visitor/",
      "/visitor/events",
      "/visitor/events/liwa-dates-festival",
      "/visitor/events/liwa-dates-festival/activities/camel-racing",
      "/visitor/explore",
      "/visitor/explore/liwa",
      "/visitor/dhafra-ai",
      "/visitor/dhafra-ai/khalas-demo",
      "/visitor/dhafra-lens",
      "/visitor/my-dhafra",
      "/visitor/sign-in",
      "/government/sign-in",
      "/government/",
      "/government/visitors",
      "/government/destinations",
      "/government/events",
      "/government/business",
      "/government/community",
      "/government/pass",
      "/government/insights",
    ];

    for (const path of paths) {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId, path).not.toBe(rootRouteId);
    }
  });
});

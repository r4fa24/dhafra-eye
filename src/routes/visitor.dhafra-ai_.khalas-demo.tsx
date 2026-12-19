import { createFileRoute } from "@tanstack/react-router";

import { KhalasDiscoveryDemo } from "@/components/dhafra/khalas-demo/experience";

export const Route = createFileRoute("/visitor/dhafra-ai_/khalas-demo")({
  head: () => ({
    meta: [
      { title: "Dhafra AI · Khalas discovery demo | DHAFRA EYE" },
      {
        name: "description",
        content:
          "Try a scripted Dhafra AI demonstration for rediscovering a fictional Khalas dates stall from Liwa Festival.",
      },
    ],
  }),
  component: KhalasDiscoveryDemo,
});

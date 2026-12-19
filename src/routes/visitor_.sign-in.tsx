import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

import { UaePassMock, useUaePassDemo } from "@/components/dhafra/uae-pass";
import { AuthLayout } from "@/components/brand/auth-layout";
import { HERO_IMAGE } from "@/data/destination-images";

export const Route = createFileRoute("/visitor_/sign-in")({
  head: () => ({
    meta: [
      { title: "Visitor sign-in — DHAFRA EYE" },
      {
        name: "description",
        content: "Sign in with UAE PASS to continue to the DHAFRA EYE Visitor Portal.",
      },
      { property: "og:title", content: "Visitor sign-in — DHAFRA EYE" },
      {
        property: "og:description",
        content: "Sign in with UAE PASS and start discovering Al Dhafra.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VisitorSignIn,
});

function VisitorSignIn() {
  const navigate = useNavigate();
  const [user, setUser] = useUaePassDemo();

  useEffect(() => {
    if (user) void navigate({ to: "/visitor/" });
  }, [navigate, user]);

  return (
    <AuthLayout
      eyebrow="Visitor Portal"
      title="Begin your journey"
      description="Sign in with UAE PASS to continue to the DHAFRA EYE Visitor Portal."
      panel={
        <>
          <img
            src={HERO_IMAGE}
            alt="Golden dunes, date palms and a desert fort in Al Dhafra"
            width={1600}
            height={900}
            fetchPriority="high"
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-charcoal/70 via-charcoal/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 hidden p-12 text-ivory lg:block">
            <p lang="ar" dir="rtl" className="font-portal-arabic text-3xl">
              أهلاً بكم في الظفرة
            </p>
            <p className="mt-3 max-w-md font-display text-4xl font-semibold leading-tight">
              Dunes, oases, islands and festivals — one region to discover.
            </p>
          </div>
        </>
      }
    >
      <UaePassMock user={user} onChange={setUser} />
    </AuthLayout>
  );
}

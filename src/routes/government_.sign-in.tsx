import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";

import { AuthLayout, Field } from "@/components/brand/auth-layout";
import { BrandMark } from "@/components/brand/brand";
import { Button } from "@/components/portal-ui/button";
import { Input } from "@/components/portal-ui/input";
import { saveProfile, type GovernmentProfile } from "@/lib/profile";
import { t, useLang } from "@/components/dhafra/i18n";

export const Route = createFileRoute("/government_/sign-in")({
  head: () => ({
    meta: [
      { title: "Government Portal login — DHAFRA EYE" },
      {
        name: "description",
        content: "Enter your name and department to open the DHAFRA EYE regional dashboard.",
      },
      { property: "og:title", content: "Government Portal login — DHAFRA EYE" },
      {
        property: "og:description",
        content: "Regional insights, visitor engagement and community impact for Al Dhafra.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GovernmentSignIn,
});

function GovernmentSignIn() {
  useLang();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ name?: string; department?: string; password?: string }>(
    {},
  );

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next: { name?: string; department?: string; password?: string } = {};
    if (name.trim().length < 2) next.name = t("Please enter your full name.");
    if (department.trim().length < 2) next.department = t("Please enter your department.");
    if (!password.length) next.password = t("Please enter a password.");
    setErrors(next);
    if (next.name || next.department || next.password) return;
    const profile: GovernmentProfile = { name: name.trim(), department: department.trim() };
    if (designation.trim()) profile.designation = designation.trim();
    saveProfile("government", profile);
    void navigate({ to: "/government" });
  };

  return (
    <AuthLayout
      eyebrow={t("Government Portal")}
      title={t("Regional dashboard")}
      description={t(
        "Enter your details to view visitor engagement, destinations and community impact across Al Dhafra.",
      )}
      languageSupport
      panelClassName="bg-palm"
      panel={
        <div className="flex size-full flex-col items-center justify-center gap-6 p-8 text-center text-ivory lg:p-14">
          <BrandMark priority className="w-28 lg:w-56" />
          <div className="hidden lg:block">
            <p className="font-display text-4xl font-semibold leading-tight">
              {t("Understand the region.")}
              <br />
              {t("Support its people.")}
            </p>
            <p className="mx-auto mt-4 max-w-sm leading-relaxed text-ivory/75">
              {t(
                "Engagement trends, destination performance and opportunities for local businesses and communities — in one place.",
              )}
            </p>
          </div>
        </div>
      }
    >
      <form onSubmit={submit} noValidate className="space-y-5">
        <Field label="Full name" htmlFor="gov-name" error={errors.name} translate>
          <Input
            id="gov-name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-12 bg-card text-base"
          />
        </Field>
        <Field label="Department" htmlFor="gov-department" error={errors.department} translate>
          <Input
            id="gov-department"
            autoComplete="organization"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            placeholder={t("e.g. Tourism Development")}
            className="h-12 bg-card text-base"
          />
        </Field>
        <Field label="Designation" hint="Optional" htmlFor="gov-designation" translate>
          <Input
            id="gov-designation"
            autoComplete="organization-title"
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            className="h-12 bg-card text-base"
          />
        </Field>
        <Field
          label="Password"
          hint={t("Any password works for this prototype")}
          htmlFor="gov-password"
          error={errors.password}
          translate
        >
          <Input
            id="gov-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={Boolean(errors.password)}
            className="h-12 bg-card text-base"
          />
        </Field>
        <Button type="submit" className="h-12 w-full text-base">
          {t("Access Government Dashboard")}
          <ArrowRight />
        </Button>
      </form>
    </AuthLayout>
  );
}

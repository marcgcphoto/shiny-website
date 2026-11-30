import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Privacy Policy — MGC Tools",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      <main className="section-shell privacy-policy">
        <h1>Privacy Policy — MGC Tools</h1>
        <p className="privacy-policy__date"><strong>Last updated:</strong> 30 November 2026</p>
        <p>MGC Tools is a private application operated by Shiny Moon Glass for internal use. It is currently in development and is not available to the public.</p>
        <p>The application is intended to connect to the Shiny Moon Glass Pinterest account with the account owner’s authorization. It will retrieve the account’s available boards so the owner can select where to publish a Pin. It is also intended to maintain a publication calendar and publish Pins selected by the owner at their scheduled time.</p>
        <p>MGC Tools will request only the Pinterest permissions needed for these functions. The account owner will authorize access through Pinterest; the application will not request the Pinterest account password.</p>
        <p>Pinterest information will be used only for the functions described above and in accordance with Pinterest’s developer terms. Access credentials will be protected against unauthorized access. Pinterest access can be revoked through the account’s Pinterest settings.</p>
        <p>This policy will be updated if the application’s data-handling practices change.</p>
      </main>
      <SiteFooter />
    </>
  );
}

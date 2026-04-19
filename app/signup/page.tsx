import { MarketingFooter } from "@/components/MarketingFooter";
import { MarketingNav } from "@/components/MarketingNav";
import { SignupForm } from "./SignupForm";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface font-body text-on-surface">
      <MarketingNav />
      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-6 pb-24 pt-32">
        <div className="rounded-xl border-t-8 border-primary bg-surface-container-lowest p-10 shadow-sm">
          <h1 className="mb-2 font-headline text-3xl font-extrabold text-primary">Join the Lyceum</h1>
          <p className="mb-8 text-sm text-on-surface-variant">
            Create an account with email and password. You can refine your profile after signing in.
          </p>
          <SignupForm />
        </div>
      </main>
      <MarketingFooter />
    </div>
  );
}

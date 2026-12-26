// Server Component
import { Logo } from "../../components/Logo";
import { SignInForm } from "./SignInForm";
import Link from "next/link";
import { publicSignUpsAllowed } from "../../lib/authFlow";

type SignInPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function SignInPage({ searchParams }: SignInPageProps) {
  const resolvedSearchParams = await searchParams;
  const from =
    typeof resolvedSearchParams.from === "string"
      ? resolvedSearchParams.from
      : "/dashboard";

  return (
    <main className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex items-center space-x-1.5">
          <Logo aria-hidden="true" />
        </div>
        <h1 className="mt-6 text-lg font-semibold text-foreground dark:text-foreground">
          ورود به حساب کاربری
        </h1>
        {publicSignUpsAllowed() && (
          <p className="mt-2 text-sm text-muted-foreground dark:text-muted-foreground">
            حساب ندارید؟
            <Link
              href="/dashboard/signup"
              className="ms-1 font-medium text-primary hover:text-primary/90 dark:text-primary hover:dark:text-primary/90"
            >
              ثبت‌نام
            </Link>
          </p>
        )}
        <SignInForm from={from} />
        <p className="mt-6 text-sm text-muted-foreground dark:text-muted-foreground">
          رمز عبور را فراموش کرده‌اید؟
          <Link
            href="/dashboard/reset"
            className="ms-1 font-medium text-primary hover:text-primary/90 dark:text-primary hover:dark:text-primary/90"
          >
            بازیابی رمز
          </Link>
        </p>
      </div>
    </main>
  );
}
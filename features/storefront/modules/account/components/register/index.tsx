"use client"

import { useActionState } from "react"
// import Input from "@/features/storefront/modules/common/components/input" 
import { LOGIN_VIEW } from "@/features/storefront/modules/account/templates/login-template" 
import ErrorMessage from "@/features/storefront/modules/checkout/components/error-message" 
import { SubmitButton } from "@/features/storefront/modules/checkout/components/submit-button" 
import { signUp } from "@/features/storefront/lib/data/user" 
import { Input } from "@/components/ui/input"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Register = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(signUp, null) 

  return (
    <div
      className="max-w-sm flex flex-col items-center"
      data-testid="register-page"
    >
      <h1 className="text-base leading-6 font-semibold uppercase mb-6">
        عضو Openfront شوید
      </h1>
      <p className="text-center text-sm leading-6 font-normal text-foreground mb-4">
        حساب Openfront بسازید و از تجربهٔ خرید بهتر استفاده کنید.
      </p>
      <form className="w-full flex flex-col" action={formAction}>
        <div className="flex flex-col w-full gap-y-2">
          <Input
            // label="First name"
            name="first_name"
            placeholder="نام"
            required
            autoComplete="given-name"
            data-testid="first-name-input"
          />
          <Input
            // label="Last name"
            name="last_name"
            placeholder="نام خانوادگی"
            required
            autoComplete="family-name"
            data-testid="last-name-input"
          />
          <Input
            // label="Email"
            name="email"
            placeholder="ایمیل"
            required
            type="email"
            autoComplete="email"
            data-testid="email-input"
          />
          <Input
            // label="Phone"
            name="phone"
            placeholder="شمارهٔ تلفن"
            type="tel"
            autoComplete="tel"
            data-testid="phone-input"
          />
          <Input
            // label="Password"
            name="password"
            placeholder="رمز عبور"
            required
            type="password"
            autoComplete="new-password"
            data-testid="password-input"
          />
        </div>
        <ErrorMessage error={message} data-testid="register-error" />
        <span className="text-center text-foreground text-xs leading-5 font-normal mt-6">
          با ساخت حساب، این موارد Openfront را می‌پذیرید:{" "}
          <a
            href="https://www.openship.org/privacy-policy"
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            سیاست حریم خصوصی
          </a>{" "}
          و{" "}
          <a
            href="https://www.openship.org/terms-of-service"
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            شرایط استفاده
          </a>
          .
        </span>
        <SubmitButton className="w-full mt-6" data-testid="register-button">
          عضویت
        </SubmitButton>
      </form>
      <span className="text-center text-foreground text-xs leading-5 font-normal mt-6">
        قبلاً عضو شده‌اید؟{" "}
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.SIGN_IN)}
          className="underline"
        >
          ورود
        </button>
        .
      </span>
    </div>
  )
}

export default Register

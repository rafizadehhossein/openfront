import { Metadata } from "next"

import LoginTemplate from "@/features/storefront/modules/account/templates/login-template"

export const metadata: Metadata = {
  title: "ورود",
  description: "وارد حساب خود شوید.",
}

export function LoginPage() {
  return <LoginTemplate />
}

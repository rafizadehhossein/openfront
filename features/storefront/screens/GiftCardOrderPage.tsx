import { Metadata } from "next"
import { confirmGiftCardPurchase } from "@/features/storefront/lib/data/gift-cards"
import LocalizedClientLink from "@/features/storefront/modules/common/components/localized-client-link"

export const metadata: Metadata = {
  title: "کارت هدیهٔ شما",
  robots: { index: false },
}

export async function GiftCardOrderPage(props: { searchParams: Promise<{ ref?: string; token?: string; result?: string }> }) {
  const { ref = "", token = "", result } = await props.searchParams
  const { order, error } = await confirmGiftCardPurchase(String(ref), String(token))
  const money = (cents: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: (order?.currencyCode || "usd").toUpperCase() }).format(cents / 100)

  let heading = "کارت هدیه"
  let body: React.ReactNode = null
  if (!order) {
    heading = "این سفارش پیدا نشد"
    body = <p className="text-base text-muted-foreground">{error}</p>
  } else if (order.code) {
    const toSomeoneElse = order.recipientEmail && order.recipientName
    heading = `Your ${money(order.amount)} gift card`
    body = (
      <>
        <p className="text-base text-muted-foreground mb-6">
          پرداخت شد. {toSomeoneElse ? `We emailed the code to ${order.recipientName} at ${order.recipientEmail}.` : "کد را برایتان ایمیل کردیم."}
        </p>
        <div className="rounded-md border px-4 py-5 text-center mb-6">
          <p className="text-sm text-muted-foreground mb-1">کد کارت هدیه</p>
          <p className="font-mono text-2xl font-semibold tracking-widest break-all" data-testid="gift-card-code">{order.code}</p>
        </div>
        <p className="text-base mb-6">
          هنگام خرید آن را در «افزودن کارت هدیه یا کد تخفیف» وارد کنید.
          {order.endsAt ? ` معتبر تا ${new Date(order.endsAt).toLocaleDateString("fa-IR", { month: "long", day: "numeric", year: "numeric" })}.` : ""}
        </p>
        <LocalizedClientLink href="/store" className="text-base underline">شروع خرید</LocalizedClientLink>
      </>
    )
  } else if (order.status === "cancelled" || result === "cancelled") {
    heading = "پرداخت کامل نشد"
    body = (
      <>
        <p className="text-base text-muted-foreground mb-6">مبلغی کسر نشد و کارت هدیه‌ای صادر نشد.</p>
        <LocalizedClientLink href="/gift-cards" className="text-base underline">تلاش دوباره</LocalizedClientLink>
      </>
    )
  } else {
    heading = "در حال تأیید پرداخت"
    body = (
      <p className="text-base text-muted-foreground">
        معمولاً چند ثانیه طول می‌کشد. صفحه را تازه کنید؛ کد هم پس از تأیید پرداخت ایمیل می‌شود.
      </p>
    )
  }

  return (
    <div className="flex-1 w-full px-6 max-w-2xl mx-auto py-12 sm:py-16">
      <h1 className="text-3xl font-semibold mb-3">{heading}</h1>
      {body}
    </div>
  )
}

import { Metadata } from "next"

import { getStore } from "@/features/storefront/lib/data/store"
import LocalizedClientLink from "@/features/storefront/modules/common/components/localized-client-link"

export const metadata: Metadata = {
  title: "خدمات مشتریان",
  description: "کمک دربارهٔ ارسال، مرجوعی و سفارش.",
}

const sections = [
  {
    id: "orders",
    title: "پیگیری سفارش",
    body: "وارد حساب شوید و «سفارش‌ها» را باز کنید تا وضعیت پرداخت و ارسال هر سفارش را ببینید. پس از ارسال، شرکت حمل و کد رهگیری در صفحهٔ سفارش نمایش داده می‌شود.",
  },
  {
    id: "shipping",
    title: "ارسال",
    body: "بسته طی ۳ تا ۵ روز کاری به محل تحویل یا در منزل به دستتان می‌رسد. گزینه‌ها و هزینهٔ ارسال منطقهٔ شما پیش از پرداخت نمایش داده می‌شود.",
  },
  {
    id: "returns",
    title: "مرجوعی و تعویض",
    body: "اندازه مناسب نیست؟ کالا را تعویض می‌کنیم یا پس از مرجوعی پولتان را برمی‌گردانیم. مبلغ به روش پرداخت اصلی برمی‌گردد.",
  },
  {
    id: "contact",
    title: "تماس با ما",
    body: "به ایمیل تأیید سفارش با ذکر شمارهٔ سفارش پاسخ دهید تا با شما تماس بگیریم.",
  },
]

export async function CustomerServicePage() {
  const store = await getStore()
  const name = store?.name || "our store"

  return (
    <div className="flex-1 w-full px-6 max-w-3xl mx-auto py-12 sm:py-16">
      <h1 className="text-3xl font-semibold mb-3">خدمات مشتریان</h1>
      <p className="text-base text-muted-foreground mb-10">
        کمک دربارهٔ سفارش، ارسال و مرجوعی در {name}.
      </p>
      <div className="flex flex-col gap-y-10">
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24">
            <h2 className="text-lg font-semibold mb-2">{section.title}</h2>
            <p className="text-base leading-7 text-foreground/80">{section.body}</p>
            {section.id === "orders" && (
              <LocalizedClientLink href="/account/orders" className="mt-3 inline-block text-base underline">
                رفتن به سفارش‌ها
              </LocalizedClientLink>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}

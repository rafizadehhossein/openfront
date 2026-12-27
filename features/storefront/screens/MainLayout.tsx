import Footer from "@/features/storefront/modules/layout/templates/footer"
import Nav from "@/features/storefront/modules/layout/templates/nav"
import OpenfrontCTA from "@/features/storefront/modules/layout/components/openfront-cta"
import FloatingOutsideCart from "@/features/storefront/modules/layout/components/openfront-cta/floating"
import { Metadata } from "next"
import InteractiveLink from "@/features/storefront/modules/common/components/interactive-link"
import StorefrontServer from "./StorefrontServer"

export async function MainLayout({ children }: { children: React.ReactNode }) {
  const hideBranding = process.env.HIDE_OPENFRONT_BRANDING === 'true'

  return (
    <StorefrontServer
      prefetchUser={true}
      prefetchCart={true}
      prefetchCollections={true}
      prefetchCategories={true}
    >
      <Nav />
      {children}
      <Footer />
      {!hideBranding && (
        <FloatingOutsideCart>
          <OpenfrontCTA />
        </FloatingOutsideCart>
      )}
    </StorefrontServer>
  )
}

export const MainNotFoundMetadata: Metadata = {
  title: "404",
  description: "مشکلی پیش آمد",
}

export function MainNotFound() {
  return (
    <div className="flex flex-col gap-4 items-center justify-center min-h-[calc(100vh-64px)]">
      <h1 className="text-2xl font-semibold text-foreground">صفحه پیدا نشد</h1>
      <p className="text-xs font-normal text-foreground">
        صفحه‌ای که می‌خواهید وجود ندارد.
      </p>
      <InteractiveLink href="/">رفتن به صفحهٔ اصلی</InteractiveLink>
    </div>
  )
}

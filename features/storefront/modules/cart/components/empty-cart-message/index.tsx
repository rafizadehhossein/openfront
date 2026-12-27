
import InteractiveLink from "@/features/storefront/modules/common/components/interactive-link"

const EmptyCartMessage = () => {
  return (
    <div className="py-48 px-2 flex flex-col justify-center items-start" data-testid="empty-cart-message">
      <h1 className="flex flex-row text-3xl font-medium gap-x-2 items-baseline">
      </h1>
      <p className="text-sm font-normal mt-4 mb-6 max-w-[32rem]">
        سبد خرید شما خالی است. از لینک زیر محصولات ما را ببینید.
      </p>
      <div>
        <InteractiveLink href="/store">دیدن محصولات</InteractiveLink>
      </div>
    </div>
  )
}

export default EmptyCartMessage

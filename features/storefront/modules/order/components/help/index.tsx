import LocalizedClientLink from "@/features/storefront/modules/common/components/localized-client-link"
import React from "react"

const Help = () => {
  return (
    <div className="mt-6">
      <h2 className="text-sm leading-6 font-semibold">کمک لازم دارید؟</h2>
      <div className="text-sm leading-6 font-normal my-2">
        <ul className="gap-y-2 flex flex-col">
          <li>
            <LocalizedClientLink href="/customer-service#contact">تماس با ما</LocalizedClientLink>
          </li>
          <li>
            <LocalizedClientLink href="/customer-service#returns">
              مرجوعی و تعویض
            </LocalizedClientLink>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Help

"use client";

import { setAddresses } from "@/features/storefront/lib/data/cart";
import compareAddresses from "@/features/storefront/lib/util/compare-addresses";
import { CircleCheck } from "lucide-react";
import Divider from "@/features/storefront/modules/common/components/divider";
import { useState } from "react";
import { usePathname, useRouter, useSearchParams, useParams } from "next/navigation";
import BillingAddress from "../billing-address";
import ErrorMessage from "../error-message";
import ShippingAddress from "../shipping-address";
import { Button } from "@/components/ui/button";
import { RiLoader2Fill } from "@remixicon/react";

const Addresses = ({
  cart,
  customer,
}: {
  cart: any | null;
  customer: any | null;
}) => {

  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // A fresh cart has no address summary to collapse. Keep the address form open
  // until both server-owned cart relationships exist, regardless of a missing
  // or stale step query parameter.
  const isOpen =
    searchParams?.get("step") === "address" ||
    !cart?.shippingAddress ||
    !cart?.billingAddress;

  const [sameAsBilling, setSameAsBilling] = useState(
    cart?.shippingAddress && cart?.billingAddress
      ? compareAddresses(cart?.shippingAddress, cart?.billingAddress)
      : true
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const toggleSameAsBilling = () => setSameAsBilling((prev) => !prev);

  const handleEdit = () => {
    router.push(pathname + "?step=address");
  };

  const params = useParams();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);

    // Check for required fields before calling setAddresses
    if (!formData.get("shippingAddress.countryCode")) {
      setError("کشور را انتخاب کنید.");
      setIsLoading(false);
      return;
    }

    if (!formData.get("shippingAddress.firstName")) {
      setError("نام خود را وارد کنید.");
      setIsLoading(false);
      return;
    }

    if (!formData.get("shippingAddress.lastName")) {
      setError("نام خانوادگی خود را وارد کنید.");
      setIsLoading(false);
      return;
    }

    if (!formData.get("shippingAddress.address1")) {
      setError("نشانی خود را وارد کنید.");
      setIsLoading(false);
      return;
    }

    if (!formData.get("shippingAddress.city")) {
      setError("شهر خود را وارد کنید.");
      setIsLoading(false);
      return;
    }

    if (!formData.get("shippingAddress.postalCode")) {
      setError("کد پستی خود را وارد کنید.");
      setIsLoading(false);
      return;
    }

    if (!formData.get("email")) {
      setError("ایمیل خود را وارد کنید.");
      setIsLoading(false);
      return;
    }

    try {
      const result = await setAddresses(null, formData);

      // If successful, redirect client-side
      if (result && typeof result === 'object' && 'success' in result && result.success === true) {
        const countryCode = params?.countryCode as string;
        router.push(`/${countryCode}/checkout?step=delivery`);
        return;
      }

      // Otherwise set the error message
      if (typeof result === 'string') {
        setError(result);
      } else if (result && typeof result === 'object' && 'message' in result) {
        setError(result.message as string);
      } else {
        setError("خطای غیرمنتظره‌ای رخ داد.");
      }
    } catch (err: any) {
      setError(err.message || err.toString());
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-background">
      <div className="flex flex-row items-center justify-between mb-6">
        <h2 className="flex flex-row text-3xl font-medium gap-x-2 items-baseline">
          نشانی ارسال
          {!isOpen && <CircleCheck className="hidden sm:block h-5 w-5" />}
        </h2>
        {!isOpen && cart?.shippingAddress && (
          <p>
            <Button
              onClick={handleEdit}
              data-testid="edit-address-button"
              variant="outline"
              size="sm"
            >
              به‌روزرسانی نشانی
            </Button>
          </p>
        )}
      </div>
      {isOpen ? (
        <form onSubmit={handleSubmit}>
          <div className="pb-8">
            <ShippingAddress
              customer={customer}
              checked={sameAsBilling}
              onChange={toggleSameAsBilling}
              cart={cart}
              countryCode={params?.countryCode as string}
            />

            {!sameAsBilling && (
              <div>
                <h2 className="text-3xl font-medium gap-x-4 pb-6 pt-8">
                  نشانی صورت‌حساب
                </h2>

                <BillingAddress cart={cart} />
              </div>
            )}
            <Button
              size="lg"
              className="mt-6"
              data-testid="submit-address-button"
              type="submit"
              disabled={isLoading}
            >
              {isLoading && <RiLoader2Fill className="me-2 h-4 w-4 animate-spin" />}
              ادامه به روش ارسال
            </Button>
            <ErrorMessage error={error} data-testid="address-error-message" />
          </div>
        </form>
      ) : (
        <div>
          <div className="text-xs font-normal">
            {cart && cart.shippingAddress ? (
              <div className="flex flex-col sm:flex-row items-start gap-6 sm:gap-x-8">
                <div
                  className="flex flex-col w-full sm:w-1/3"
                  data-testid="shipping-address-summary"
                >
                  <p className="text-sm font-medium text-foreground mb-1">
                    نشانی ارسال
                  </p>
                  <p className="text-sm font-normal text-muted-foreground">
                    {cart.shippingAddress.firstName}{" "}
                    {cart.shippingAddress.lastName}
                  </p>
                  <p className="text-sm font-normal text-muted-foreground">
                    {cart.shippingAddress.address1}{" "}
                    {cart.shippingAddress.address2}
                  </p>
                  <p className="text-sm font-normal text-muted-foreground">
                    {cart.shippingAddress.city}
                    {cart.shippingAddress.province && `, ${cart.shippingAddress.province}`}
                  </p>
                  <p className="text-sm font-normal text-muted-foreground">
                    {cart.shippingAddress.postalCode} {cart.shippingAddress.countryCode?.toUpperCase()}
                  </p>
                </div>

                <div
                  className="flex flex-col w-full sm:w-1/3"
                  data-testid="shipping-contact-summary"
                >
                  <p className="text-sm font-medium text-foreground mb-1">
                    تماس
                  </p>
                  <p className="text-sm font-normal text-muted-foreground">
                    {cart.shippingAddress.phone}
                  </p>
                  <p className="text-sm font-normal text-muted-foreground">
                    {cart.email}
                  </p>
                </div>

                <div
                  className="flex flex-col w-full sm:w-1/3"
                  data-testid="billing-address-summary"
                >
                  <p className="text-sm font-medium text-foreground mb-1">
                    نشانی صورت‌حساب
                  </p>

                  {sameAsBilling ? (
                    <p className="text-sm font-normal text-muted-foreground">
                      نشانی صورت‌حساب و ارسال یکی است.
                    </p>
                  ) : (
                    <>
                      <p className="text-sm font-normal text-muted-foreground">
                        {cart.billingAddress?.firstName}{" "}
                        {cart.billingAddress?.lastName}
                      </p>
                      <p className="text-sm font-normal text-muted-foreground">
                        {cart.billingAddress?.address1}{" "}
                        {cart.billingAddress?.address2}
                      </p>
                      <p className="text-sm font-normal text-muted-foreground">
                        {cart.billingAddress?.city}
                        {cart.billingAddress?.province && `, ${cart.billingAddress.province}`}
                      </p>
                      <p className="text-sm font-normal text-muted-foreground">
                        {cart.billingAddress?.postalCode} {cart.billingAddress?.countryCode?.toUpperCase()}
                      </p>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div>
                <RiLoader2Fill className="animate-spin h-5 w-5" />
              </div>
            )}
          </div>
        </div>
      )}
      <Divider className="mt-8" />
    </div>
  );
};

export default Addresses;

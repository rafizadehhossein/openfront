"use client";
import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";
import React from "react";

interface CartTotalsProps {
  data: {
    subtotal?: number | string | null;
    discount?: number | string | null;
    giftCardTotal?: number | string | null;
    giftCard?: string | null;
    shipping?: number | string | null;
    tax?: number | string | null;
    total?: number | string | null;
  } | null;
}

const CartTotals = ({ data }: CartTotalsProps) => {
  if (!data) {
    return null;
  }

  return (
    <div>
      <div className="flex flex-col gap-y-2 text-base font-medium text-muted-foreground">
        <div className="flex items-center justify-between">
          <span className="flex gap-x-2 items-center">
            جمع جزء
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Info className="w-4 h-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  جمع سبد بدون هزینهٔ ارسال و مالیات.
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </span>
          <span>{data.subtotal}</span>
        </div>

        {data.discount && data.discount !== "0" && (
          <div className="flex justify-between">
            <span>تخفیف</span>
            <span className="text-blue-600">- {data.discount}</span>
          </div>
        )}

        {data.giftCardTotal && data.giftCardTotal !== "0" && (
          <div className="flex justify-between">
            <span>کارت هدیه</span>
            <span className="text-blue-600">- {data.giftCardTotal}</span>
          </div>
        )}
        <div className="flex items-center justify-between">
          <span>هزینهٔ ارسال</span>
          <span>{data.shipping}</span>
        </div>

        <div className="flex justify-between">
          <span className="flex gap-x-1 items-center">مالیات</span>
          <span>{data.tax}</span>
        </div>
      </div>
      <div className="h-px w-full border-b my-4" />
      <div className="flex items-center justify-between mb-2 text-base font-medium">
        <span>جمع کل</span>
        <span className="text-2xl font-semibold">{data.total}</span>
      </div>
      {data.giftCard && (
        <div className="flex items-center justify-between text-base font-medium text-muted-foreground">
          <span>پرداخت‌شده با کارت هدیه</span>
          <span>{data.giftCard}</span>
        </div>
      )}
      <div className="h-px w-full border-b mt-4" />
    </div>
  );
};

export default CartTotals;

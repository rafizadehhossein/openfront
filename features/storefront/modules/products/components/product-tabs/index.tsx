"use client"

import { useState } from "react"
import Back from "../../../common/icons/back"
import FastDelivery from "../../../common/icons/fast-delivery"
import Refresh from "../../../common/icons/refresh"

import Accordion from "./accordion"

// Define inline types based on schema assumptions
type Measurement = {
  type: string;
  value: string | number; // Assuming value can be string or number
  unit: string;
};

type ProductVariantForTabs = {
  id: string;
  measurements?: Measurement[] | null;
};

type ProductTypeInfo = {
  value: string;
  // Add other fields if needed
};

type ProductTagInfo = {
  id: string;
  value: string;
  // Add other fields if needed
};

type ProductForTabs = {
  id: string;
  material?: string | null;
  originCountry?: string | null; // Corrected name
  productType?: ProductTypeInfo | null; // Corrected name and assumed structure
  productVariants?: ProductVariantForTabs[] | null; // Corrected name
  tags?: ProductTagInfo[] | null; // Assumed structure
};

type ProductTabsProps = {
  product: ProductForTabs; // Use defined type
};

const ProductTabs = ({ product }: ProductTabsProps) => {
  const [activeTab, setActiveTab] = useState(0)

  const tabs = [
    {
      label: "اطلاعات محصول",
      component: <ProductInfoTab product={product} />,
    },
    {
      label: "ارسال و مرجوعی",
      component: <ShippingInfoTab />,
    },
  ]

  return (
    <div className="w-full">
      {/* Accordion for large screens */}
      <div className="hidden lg:block">
        <Accordion type="multiple">
          {tabs.map((tab, i) => (
            <Accordion.Item
              key={i}
              title={tab.label}
              headingSize="medium"
              value={tab.label}
            >
              {tab.component}
            </Accordion.Item>
          ))}
        </Accordion>
      </div>

      {/* Regular tabs for medium and small screens */}
      <div className="lg:hidden">
        <div className="flex border-b border-gray-200">
          {tabs.map((tab, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`flex-1 py-3 px-4 text-sm font-medium text-center transition-colors ${
                activeTab === i
                  ? "border-b-2 border-black text-black"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="pt-4">
          {tabs[activeTab].component}
        </div>
      </div>
    </div>
  )
}

const ProductInfoTab = ({ product }: ProductTabsProps) => {
  // Helper function to find measurement by type
  const getMeasurement = (type: string) => {
    const variant = product.productVariants?.[0]; // Using first variant for now
    if (!variant?.measurements?.length) return null;

    return variant.measurements.find((m: Measurement) => m.type === type); // Use Measurement type
  };

  // Get weight and dimensions measurements
  const weightMeasurement = getMeasurement('weight');
  const lengthMeasurement = getMeasurement('length');
  const widthMeasurement = getMeasurement('width');
  const heightMeasurement = getMeasurement('height');

  const dimensionsString = lengthMeasurement && widthMeasurement && heightMeasurement
    ? `${lengthMeasurement.value}${lengthMeasurement.unit} x ${widthMeasurement.value}${widthMeasurement.unit} x ${heightMeasurement.value}${heightMeasurement.unit}`
    : null;

  // Only the details this product has: no rows of dashes.
  const rows = [
    ["جنس", product.material],
    ["کشور سازنده", product.originCountry],
    ["نوع", product.productType?.value],
    ["وزن", weightMeasurement ? `${weightMeasurement.value} ${weightMeasurement.unit}` : null],
    ["ابعاد", dimensionsString],
  ].filter((row): row is [string, string] => !!row[1]);

  return (
    <div className="text-xs leading-5 font-normal py-8">
      {rows.length ? (
        <div className="grid grid-cols-2 gap-x-8 gap-y-4">
          {rows.map(([label, value]) => (
            <div key={label}>
              <span className="font-semibold">{label}</span>
              <p>{value}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>برای جزئیات، توضیحات بالا را ببینید.</p>
      )}
    </div>
  )
}

const ShippingInfoTab = () => {
  return (
    <div className="text-xs leading-5 font-normal py-8">
      <div className="grid grid-cols-1 gap-y-8">
        <div className="flex items-start gap-x-2">
          <FastDelivery />
          <div>
            <span className="font-semibold">ارسال سریع</span>
            <p className="max-w-sm">
              بسته طی ۳ تا ۵ روز کاری به محل تحویل یا در منزل به دستتان می‌رسد.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-x-2">
          <Refresh />
          <div>
            <span className="font-semibold">تعویض آسان</span>
            <p className="max-w-sm">
              اندازه مناسب نیست؟ نگران نباشید، آن را با کالای جدید تعویض می‌کنیم.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-x-2">
          <Back />
          <div>
            <span className="font-semibold">مرجوعی آسان</span>
            <p className="max-w-sm">
              کافی است کالا را برگردانید تا پولتان را پس بدهیم. بدون سؤال و با کمترین دردسر.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductTabs

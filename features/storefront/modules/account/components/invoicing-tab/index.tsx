"use client"

import { User } from "@/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Copy, RefreshCw, Info, Mail, Zap, Bot, TicketCheck, Clock, CheckIcon, List, CheckCircle, AlertCircle, MoreVertical } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import BusinessAccountRequestForm from "./business-account-request-form"
import { toast } from "@/components/ui/use-toast"
import PaymentDialog from "./invoice-payment-dialog"
import OrderCard from "../order-card"
import { useState, useActionState, useEffect } from "react"
import { regenerateCustomerToken } from "@/features/storefront/lib/data/business-accounts"

type BusinessAccountTabProps = {
  customer: User
  businessAccount: any
  businessAccountRequest: any  
  orders: any[]
  unpaidLineItems: any
}

const InvoicingTab = ({ customer, businessAccount, businessAccountRequest, orders, unpaidLineItems }: BusinessAccountTabProps) => {
  const [showPaymentDialog, setShowPaymentDialog] = useState(false)
  const [tokenCopied, setTokenCopied] = useState(false)
  
  // Server actions with useActionState
  const [tokenState, tokenAction] = useActionState(regenerateCustomerToken, { success: false, error: '' })

  // Determine account status from server data
  const getAccountStatus = () => {
    if (businessAccount) {
      return businessAccount.status === 'suspended' ? 'suspended' : 'active'
    }
    if (businessAccountRequest) {
      return businessAccountRequest.status === 'pending' ? 'pending' : 'none'
    }
    return 'none'
  }

  const accountStatus = getAccountStatus()

  // Helper functions for order categorization
  // For business accounts, orders are paid/unpaid based on whether they have been included in paid invoices
  // We need to check if the order has AccountLineItems with paymentStatus 'paid' or 'unpaid'
  const getOrderCounts = () => {
    const allOrders = orders.length
    
    // For business accounts, an order is "paid" if it's NOT in the current unpaid balance
    // Check if order is in unpaidLineItems regions
    const unpaidOrderIds = new Set()
    if (unpaidLineItems?.regions) {
      unpaidLineItems.regions.forEach((region: any) => {
        region.lineItems?.forEach((lineItem: any) => {
          if (lineItem.order?.id) {
            unpaidOrderIds.add(lineItem.order.id)
          }
        })
      })
    }
    
    const unpaidOrders = orders.filter(order => unpaidOrderIds.has(order.id)).length
    const paidOrders = allOrders - unpaidOrders
    
    return {
      all: allOrders,
      paid: paidOrders,
      unpaid: unpaidOrders
    }
  }

  const filterOrdersByStatus = (status: string) => {
    // Build set of unpaid order IDs from unpaidLineItems
    const unpaidOrderIds = new Set()
    if (unpaidLineItems?.regions) {
      unpaidLineItems.regions.forEach((region: any) => {
        region.lineItems?.forEach((lineItem: any) => {
          if (lineItem.order?.id) {
            unpaidOrderIds.add(lineItem.order.id)
          }
        })
      })
    }

    switch (status) {
      case 'paid':
        return orders.filter(order => !unpaidOrderIds.has(order.id))
      case 'unpaid':
        return orders.filter(order => unpaidOrderIds.has(order.id))
      default:
        return orders
    }
  }

  const orderCounts = getOrderCounts()

  const currentToken = tokenState.success && 'token' in tokenState ? tokenState.token : null

  const copyToken = async () => {
    if (currentToken) {
      await navigator.clipboard.writeText(currentToken)
      setTokenCopied(true)
      setTimeout(() => setTokenCopied(false), 1500)
    }
  }

  const handleTokenRegenerate = () => {
    const formData = new FormData()
    tokenAction(formData)
  }

  if (tokenState.success && 'token' in tokenState) {
    toast({
      title: "توکن دوباره ساخته شد",
      description: "همین حالا آن را کپی کنید. دوباره نمایش داده نمی‌شود.",
    })
  }

  if (tokenState.error) {
    toast({
      title: "خطا",
      description: tokenState.error,
      variant: "destructive",
    })
  }

  // State 1: Empty State (No Account Request)
  if (accountStatus === 'none') {
    return (
      <div className="text-center p-14 w-full group transition duration-500 hover:duration-200">
        <div className="flex justify-center isolate">
          <div className="bg-background size-12 grid place-items-center rounded-xl relative left-2.5 top-1.5 -rotate-6 shadow-lg ring-1 ring-border group-hover:-translate-x-5 group-hover:-rotate-12 group-hover:-translate-y-0.5 transition duration-500 group-hover:duration-200">
            <TicketCheck className="w-4 h-4 fill-indigo-200 stroke-indigo-400 dark:stroke-indigo-600 dark:fill-indigo-950" />
          </div>
          <div className="bg-background size-12 grid place-items-center rounded-xl relative z-10 shadow-lg ring-1 ring-border group-hover:-translate-y-0.5 transition duration-500 group-hover:duration-200">
            <Bot className="w-4 h-4 fill-orange-300 stroke-orange-500 dark:stroke-amber-600 dark:fill-amber-950" />
          </div>
          <div className="bg-background size-12 grid place-items-center rounded-xl relative right-2.5 top-1.5 rotate-6 shadow-lg ring-1 ring-border group-hover:translate-x-5 group-hover:rotate-12 group-hover:-translate-y-0.5 transition duration-500 group-hover:duration-200">
            <Zap className="w-4 h-4 fill-emerald-200 stroke-emerald-400 dark:stroke-emerald-600 dark:fill-emerald-900" />
          </div>
        </div>
        <h2 className="text-foreground font-medium mt-6">حساب تجاری</h2>
        <div className="text-sm text-muted-foreground mt-1">
          <p className="mb-4">با حساب تجاری می‌توانید با شرایط پرداخت منعطف، سفارش دادن را ساده‌تر کنید.</p>
          <div className="flex flex-col space-y-3 my-6 items-center">
            <span className="size-max flex items-center whitespace-nowrap ring-1 ring-inset bg-white text-gray-900 ring-gray-200 shadow-xs gap-1.5 py-1 px-2.5 text-sm font-medium rounded-lg">
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none" className="text-indigo-400">
                <circle cx="4" cy="4" r="2.5" fill="currentColor" stroke="currentColor"></circle>
              </svg>
              مناسب عمده‌فروشی، پخش و خرید انبوه
            </span>
            <span className="size-max flex items-center whitespace-nowrap ring-1 ring-inset bg-white text-gray-900 ring-gray-200 shadow-xs gap-1.5 py-1 px-2.5 text-sm font-medium rounded-lg">
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none" className="text-orange-500">
                <circle cx="4" cy="4" r="2.5" fill="currentColor" stroke="currentColor"></circle>
              </svg>
              دستیارهای هوش مصنوعی از طرف شما سبد بسازند و سفارش ثبت کنند
            </span>
            <span className="size-max flex items-center whitespace-nowrap ring-1 ring-inset bg-white text-gray-900 ring-gray-200 shadow-xs gap-1.5 py-1 px-2.5 text-sm font-medium rounded-lg">
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none" className="text-emerald-400">
                <circle cx="4" cy="4" r="2.5" fill="currentColor" stroke="currentColor"></circle>
              </svg>
              ماهی یک بار با شرایط منعطف پرداخت کنید
            </span>
          </div>
        </div>
        <BusinessAccountRequestForm customer={customer} />
      </div>
    )
  }

  // State 2: Pending State
  if (accountStatus === 'pending') {
    return (
      <div className="text-center p-14 w-full group transition duration-500 hover:duration-200">
        <div className="flex justify-center isolate">
          <div className="bg-background size-12 grid place-items-center rounded-xl relative left-2.5 top-1.5 -rotate-6 shadow-lg ring-1 ring-border group-hover:-translate-x-5 group-hover:-rotate-12 group-hover:-translate-y-0.5 transition duration-500 group-hover:duration-200">
            <TicketCheck className="w-4 h-4 fill-indigo-200 stroke-indigo-400 dark:stroke-indigo-600 dark:fill-indigo-950" />
          </div>
          <div className="bg-background size-12 grid place-items-center rounded-xl relative z-10 shadow-lg ring-1 ring-border group-hover:-translate-y-0.5 transition duration-500 group-hover:duration-200">
            <Bot className="w-4 h-4 fill-orange-300 stroke-orange-500 dark:stroke-amber-600 dark:fill-amber-950" />
          </div>
          <div className="bg-background size-12 grid place-items-center rounded-xl relative right-2.5 top-1.5 rotate-6 shadow-lg ring-1 ring-border group-hover:translate-x-5 group-hover:rotate-12 group-hover:-translate-y-0.5 transition duration-500 group-hover:duration-200">
            <Zap className="w-4 h-4 fill-emerald-200 stroke-emerald-400 dark:stroke-emerald-600 dark:fill-emerald-900" />
          </div>
        </div>
        <h2 className="text-foreground font-medium mt-6">حساب تجاری</h2>
        <div className="text-sm text-muted-foreground mt-1">
          <p className="mb-4">تیم ما در حال بررسی درخواست حساب تجاری شماست.</p>
          <div className="flex flex-col space-y-3 my-6 items-center">
            <span className="size-max flex items-center whitespace-nowrap ring-1 ring-inset bg-white text-gray-900 ring-gray-200 shadow-xs gap-1.5 py-1 px-2.5 text-sm font-medium rounded-lg">
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none" className="text-indigo-400">
                <circle cx="4" cy="4" r="2.5" fill="currentColor" stroke="currentColor"></circle>
              </svg>
              مناسب عمده‌فروشی، پخش و خرید انبوه
            </span>
            <span className="size-max flex items-center whitespace-nowrap ring-1 ring-inset bg-white text-gray-900 ring-gray-200 shadow-xs gap-1.5 py-1 px-2.5 text-sm font-medium rounded-lg">
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none" className="text-orange-500">
                <circle cx="4" cy="4" r="2.5" fill="currentColor" stroke="currentColor"></circle>
              </svg>
              دستیارهای هوش مصنوعی از طرف شما سبد بسازند و سفارش ثبت کنند
            </span>
            <span className="size-max flex items-center whitespace-nowrap ring-1 ring-inset bg-white text-gray-900 ring-gray-200 shadow-xs gap-1.5 py-1 px-2.5 text-sm font-medium rounded-lg">
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none" className="text-emerald-400">
                <circle cx="4" cy="4" r="2.5" fill="currentColor" stroke="currentColor"></circle>
              </svg>
              ماهی یک بار با شرایط منعطف پرداخت کنید
            </span>
          </div>
        </div>
        <Button disabled size="lg" className="mb-6">
          <Clock className="h-4 w-4 me-2 opacity-60" />
          درخواست در انتظار
        </Button>
        <div className="max-w-md mx-auto bg-white shadow-xs ring-1 ring-inset ring-gray-950/5 rounded-[12px] p-6 text-center relative before:absolute before:inset-1 before:shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1),0px_3px_3px_0px_rgba(0,0,0,0.09),1px_8px_5px_0px_rgba(0,0,0,0.05),2px_21px_6px_0px_rgba(0,0,0,0),0px_0px_0px_1px_rgba(0,0,0,0.08),1px_13px_5px_0px_rgba(0,0,0,0.01),0px_-2px_2px_0px_rgba(0,0,0,0.13)_inset] before:ring-1 before:ring-gray-950/5 before:rounded-[8px]">
          <div className="relative flex shrink-0 items-center justify-center size-12 rounded-[12px] bg-white shadow-xs ring-1 ring-inset ring-gray-950/5 mx-auto mb-4 before:absolute before:inset-1 before:shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1),0px_3px_3px_0px_rgba(0,0,0,0.09),1px_8px_5px_0px_rgba(0,0,0,0.05),2px_21px_6px_0px_rgba(0,0,0,0),0px_0px_0px_1px_rgba(0,0,0,0.08),1px_13px_5px_0px_rgba(0,0,0,0.01),0px_-2px_2px_0px_rgba(0,0,0,0.13)_inset] before:ring-1 before:ring-gray-950/5 before:rounded-[8px]">
            <Clock className="w-5 h-5 text-gray-600 z-1" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">در حال بررسی</h3>
          <p className="text-gray-600 mb-6">درخواست حساب تجاری شما در حال بررسی است. معمولاً ۱ تا ۲ روز کاری طول می‌کشد.</p>
          <div className="space-y-4 text-start">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-gray-700">تیم ما اطلاعات کسب‌وکار شما را تأیید می‌کند</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-gray-700">پس از تأیید، ایمیل دریافت می‌کنید</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-gray-700">پس از تأیید، توکن مشتری API را دریافت می‌کنید</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-gray-700">بلافاصله پس از تأیید سفارش دهید</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // State 3: Active State
  if (accountStatus === 'active' && businessAccount) {
    const hasUnpaidItems = unpaidLineItems?.success && unpaidLineItems?.regions?.some((region: any) => region.totalAmount > 0)
    
    return (
      <div className="min-h-screen bg-background p-6 md:p-8">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header Status */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-foreground">حساب تجاری فعال</h1>
                <p className="text-muted-foreground mb-3">حساب تجاری شما فعال و آمادهٔ سفارش از طریق API است.</p>
                <span className="size-max flex items-center whitespace-nowrap rounded-full ring-1 ring-inset bg-white text-gray-900 ring-gray-200 shadow-xs gap-1.5 py-0.5 px-2 text-sm font-medium">
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none" className="text-indigo-400">
                    <circle cx="4" cy="4" r="2.5" fill="currentColor" stroke="currentColor"></circle>
                  </svg>
                  {businessAccount?.status === 'active' ? "فعال" 
                    : businessAccount?.status === 'suspended' ? "معلق"
                    : businessAccount?.status === 'not_approved' ? "تأیید نشده"
                    : businessAccount?.status === 'overdue' ? "سررسید گذشته"
                    : businessAccount?.status === 'paid' ? "پرداخت‌شده"
                    : "نامشخص"}
                </span>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onClick={() => setShowPaymentDialog(true)}
                    disabled={!hasUnpaidItems}
                  >
                    {hasUnpaidItems ? "پرداخت مانده‌حساب" : "مانده‌ای ندارید"}
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    درخواست افزایش اعتبار
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    ایمیل به بخش حساب‌ها
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Account Balance */}
            <div className="space-y-6">
              <h2 className="text-xl font-medium text-foreground">مانده‌حساب</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2">
                  <span className="text-muted-foreground">ماندهٔ فعلی:</span>
                  <span className="text-2xl font-semibold text-foreground">{businessAccount.formattedTotalOwedInAccountCurrency}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-muted-foreground">سقف اعتبار:</span>
                  <span className="text-lg font-medium text-foreground">{businessAccount.formattedCreditLimit}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-muted-foreground">اعتبار موجود:</span>
                  <span className="text-lg font-medium text-green-600">{businessAccount.formattedAvailableCreditInAccountCurrency}</span>
                </div>
              </div>
            </div>

            {/* API Access */}
            <div className="space-y-6">
              <h2 className="text-xl font-medium text-foreground">دسترسی API</h2>
              <div className="space-y-6">
                <div className="space-y-3">
                  <Label className="text-sm font-medium text-foreground">توکن مشتری</Label>
                  <p className="text-xs text-muted-foreground">
                    از این توکن در درخواست‌های API برای ثبت سفارش روی حساب خود استفاده کنید.
                  </p>
                  <div className="relative">
                    <Input 
                      value={currentToken || '••••••••••••••••••••••••'}
                      readOnly 
                      className="font-mono bg-muted/30 pe-20" 
                    />
                    <div className="absolute inset-y-0 end-0 flex items-center">
                      <TooltipProvider delayDuration={0}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              onClick={copyToken}
                              className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 flex h-full w-9 items-center justify-center transition-[color,box-shadow] outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed"
                              aria-label={tokenCopied ? "کپی شد" : "کپی"}
                              disabled={tokenCopied || !currentToken}
                            >
                              <div
                                className={cn(
                                  "transition-all",
                                  tokenCopied ? "scale-100 opacity-100" : "scale-0 opacity-0"
                                )}
                              >
                                <CheckIcon
                                  className="stroke-emerald-500"
                                  size={16}
                                  aria-hidden="true"
                                />
                              </div>
                              <div
                                className={cn(
                                  "absolute transition-all",
                                  tokenCopied ? "scale-0 opacity-0" : "scale-100 opacity-100"
                                )}
                              >
                                <Copy size={16} aria-hidden="true" />
                              </div>
                            </button>
                          </TooltipTrigger>
                          <TooltipContent className="px-2 py-1 text-xs">
                            کپی
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <TooltipProvider delayDuration={0}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              onClick={handleTokenRegenerate}
                              className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed"
                              aria-label="ساخت دوبارهٔ توکن"
                            >
                              <RefreshCw size={16} aria-hidden="true" />
                            </button>
                          </TooltipTrigger>
                          <TooltipContent className="px-2 py-1 text-xs">
                            ساخت دوبارهٔ توکن
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="space-y-6">
            <h2 className="text-xl font-medium text-foreground">سفارش‌های اخیر</h2>

            {orders.length > 0 ? (
              <Tabs defaultValue="all">
                <ScrollArea>
                  <TabsList className="mb-4 gap-1 bg-transparent">
                    <TabsTrigger
                      value="all"
                      className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full data-[state=active]:shadow-none"
                    >
                      <List
                        className="-ms-0.5 me-1.5 opacity-60"
                        size={16}
                        aria-hidden="true"
                      />
                      همه
                      <span className="ms-1.5 text-xs opacity-60">{orderCounts.all}</span>
                    </TabsTrigger>
                    <TabsTrigger
                      value="paid"
                      className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full data-[state=active]:shadow-none"
                    >
                      <CheckCircle
                        className="-ms-0.5 me-1.5 opacity-60"
                        size={16}
                        aria-hidden="true"
                      />
                      پرداخت‌شده
                      <span className="ms-1.5 text-xs opacity-60">{orderCounts.paid}</span>
                    </TabsTrigger>
                    <TabsTrigger
                      value="unpaid"
                      className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full data-[state=active]:shadow-none"
                    >
                      <AlertCircle
                        className="-ms-0.5 me-1.5 opacity-60"
                        size={16}
                        aria-hidden="true"
                      />
                      پرداخت‌نشده
                      <span className="ms-1.5 text-xs opacity-60">{orderCounts.unpaid}</span>
                    </TabsTrigger>
                  </TabsList>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>
                
                <TabsContent value="all">
                  <div className="space-y-6">
                    {filterOrdersByStatus('all').slice(0, 5).map((order) => (
                      <div key={order.id} className="border-b pb-6 last:pb-0 last:border-none">
                        <OrderCard order={order} />
                      </div>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="paid">
                  <div className="space-y-6">
                    {filterOrdersByStatus('paid').slice(0, 5).map((order) => (
                      <div key={order.id} className="border-b pb-6 last:pb-0 last:border-none">
                        <OrderCard order={order} />
                      </div>
                    ))}
                  </div>
                  {filterOrdersByStatus('paid').length === 0 && (
                    <p className="text-gray-500 text-center py-8">هنوز سفارش پرداخت‌شده‌ای ندارید.</p>
                  )}
                </TabsContent>
                
                <TabsContent value="unpaid">
                  <div className="space-y-6">
                    {filterOrdersByStatus('unpaid').slice(0, 5).map((order) => (
                      <div key={order.id} className="border-b pb-6 last:pb-0 last:border-none">
                        <OrderCard order={order} />
                      </div>
                    ))}
                  </div>
                  {filterOrdersByStatus('unpaid').length === 0 && (
                    <p className="text-gray-500 text-center py-8">سفارش پرداخت‌نشده‌ای ندارید.</p>
                  )}
                </TabsContent>
              </Tabs>
            ) : (
              <p className="text-muted-foreground">هنوز سفارشی ندارید. با توکن مشتری خود سفارش دهید!</p>
            )}
          </div>

        </div>

        {/* Payment Dialog */}
        {showPaymentDialog && (
          <PaymentDialog
            isOpen={showPaymentDialog}
            onClose={() => setShowPaymentDialog(false)}
            businessAccount={businessAccount}
            unpaidLineItems={unpaidLineItems}
          />
        )}
      </div>
    )
  }

  // State 4: Suspended State  
  if (accountStatus === 'suspended') {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-100 mx-auto">
              <Info className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-red-800">حساب معلق شده است</h3>
            <p className="text-gray-600">
              حساب تجاری شما معلق شده است. با بخش مالی تماس بگیرید.
            </p>
            
            <div className="flex gap-4 justify-center pt-4">
              <Button variant="outline">
                <Mail className="h-4 w-4 me-2" />
                تماس با بخش مالی
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return null
}

export default InvoicingTab
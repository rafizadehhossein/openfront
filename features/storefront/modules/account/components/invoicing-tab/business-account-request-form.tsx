"use client"

import { useState, useActionState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "@/components/ui/use-toast"
import { TicketCheck } from "lucide-react"
import { User } from "@/types"
import { submitBusinessAccountRequest } from "@/features/storefront/lib/data/business-accounts"

type BusinessAccountRequestFormProps = {
  customer: User
}

const BusinessAccountRequestForm = ({ customer }: BusinessAccountRequestFormProps) => {
  // Server action with useActionState
  const [state, action, loading] = useActionState(submitBusinessAccountRequest, { success: false })

  const handleSubmit = () => {
    const form = new FormData()
    form.append('customerId', customer.id)
    form.append('businessName', customer.name || "حساب تجاری")
    form.append('businessType', 'other')
    form.append('monthlyOrderVolume', 'medium')
    form.append('requestedCreditLimit', '100000')
    form.append('businessDescription', "درخواست حساب تجاری")
    
    action(form)
  }

  // Handle server action results
  if (state.success) {
    toast({
      title: "درخواست ثبت شد!",
      description: state.message || "درخواست حساب تجاری شما برای بررسی ثبت شد.",
    })
    // Refresh the page to show the new state
    window.location.reload()
  }

  if (state.error) {
    toast({
      title: "خطا",
      description: state.error,
      variant: "destructive",
    })
  }

  return (
    <Button onClick={handleSubmit} disabled={loading} size="lg">
      <TicketCheck className="h-4 w-4 me-2 opacity-60" />
      {loading ? "در حال ارسال درخواست..." : "درخواست خرید اعتباری"}
    </Button>
  )
}

export default BusinessAccountRequestForm
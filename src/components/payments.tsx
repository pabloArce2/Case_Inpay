import React, { useEffect, useState } from "react"
import rawData from "@/data/payments.json"
import type { Payment } from "@/types"
import { BarChartOutlined } from "@ant-design/icons"

import { cn } from "@/lib/utils"

import { PaymentsSidebar } from "./PaymentsSidebar"
import { PaymentTable } from "./PaymentTable"

interface PaymentProps {
    className?: string
}

const Payments: React.FC<PaymentProps> = ({ className }) => {
    const [data, setData] = useState<Payment[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setTimeout(() => {
            setData(rawData as Payment[])
            setLoading(false)
        }, 800)
    }, [])

    return (
        <div className={cn("flex items-center justify-center", className)}>
            <div className="flex w-11/12 flex-col gap-4">
                <div className="justify-baseline flex items-start gap-2">
                    <h1 className="text-3xl tracking-tight lg:text-4xl">
                        <BarChartOutlined className="text-" /> - Payments
                    </h1>
                </div>
                <div className="flex w-full gap-4">
                    <div className="w-6/8">
                        <PaymentTable data={data} loading={loading} />
                    </div>

                    <PaymentsSidebar className="w-2/8" data={data} />
                </div>
            </div>
        </div>
    )
}

export default Payments

import React, { useEffect, useState } from "react"
import rawData from "@/data/payments.json"
import type { Payment } from "@/types"

import { cn } from "@/lib/utils"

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
        }, 300)
    }, [])

    return (
        <div className={cn("items-center justify-center", className)}>
            <div className="w-7/8 h-7/8 flex">
                <div className="w-4/5 px-4 flex flex-col gap-4">
                    <div className="flex gap-2">
                        <h1>Payments</h1>
                        <div className="p-4 bg-amber-100 ml-auto "></div>
                        <div className="p-4 bg-amber-100"></div>
                    </div>
                    <PaymentTable data={data} loading={loading} />
                </div>
                <div className="w-1/5">
                    <p>2</p>
                </div>
            </div>
        </div>
    )
}

export default Payments

import React, { useEffect, useMemo, useState } from "react"
import rawData from "@/data/payments.json"
import type { Payment } from "@/types"
import { BarChartOutlined } from "@ant-design/icons"
import dayjs from "dayjs"

import { cn } from "@/lib/utils"
import { PaymentsSidebar, type PaymentFilters } from "@/components/PaymentsSidebar"
import { PaymentTable } from "@/components/PaymentTable"

interface PaymentProps {
    className?: string
}

const Payments: React.FC<PaymentProps> = ({ className }) => {
    const [rawPayments, setRawPayments] = useState<Payment[]>([])
    const [loading, setLoading] = useState(true)

    const [filters, setFilters] = useState<PaymentFilters>({
        amount: undefined,
        amountOperator: "gt",
        states: [],
        date: null,
    })

    useEffect(() => {
        const timer = setTimeout(() => {
            setRawPayments(rawData as Payment[])
            setLoading(false)
        }, 800)
        return () => clearTimeout(timer)
    }, [])

    const processedData = useMemo(() => {
        let result = [...rawPayments]

        if (filters.states && filters.states.length > 0) {
            result = result.filter((p) => filters.states?.includes(p.status))
        }

        if (filters.amount !== undefined && filters.amount !== null) {
            result = result.filter((p) => {
                return filters.amountOperator === "gt"
                    ? p.amount > (filters.amount ?? 0)
                    : p.amount < (filters.amount ?? 0)
            })
        }

        if (filters.date) {
            result = result.filter((p) => dayjs(p.date).isSame(dayjs(filters.date), "day"))
        }

        return result
    }, [rawPayments, filters])

    return (
        <div className={cn("flex items-center justify-center", className)}>
            <div className="flex w-11/12 flex-col gap-4">
                <div className="justify-baseline flex">
                    <h1 className="font-urbanist flex items-center gap-2 text-3xl tracking-tight lg:text-4xl">
                        <BarChartOutlined className="" />
                        Payments
                    </h1>
                    <img src="/logo.svg" alt="Logo" className="h-18 w-18 ml-auto" />
                </div>
                <div className="flex w-full gap-4">
                    <div className="w-6/8">
                        <PaymentTable data={processedData} loading={loading} />
                    </div>

                    <PaymentsSidebar
                        className="w-2/8"
                        data={processedData}
                        filters={filters}
                        onFilterChange={setFilters}
                    />
                </div>
            </div>
        </div>
    )
}

export default Payments

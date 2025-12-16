import React from "react"
import { FloatButton } from "antd"

import { cn } from "@/lib/utils"

interface PaymentProps {
    className?: string
}

const Payments: React.FC<PaymentProps> = ({ className }) => {
    return (
        <div className={cn("p-4 bg-white rounded shadow", className)}>
            <p>Payments</p>
            <FloatButton>Pay</FloatButton>
        </div>
    )
}

export default Payments

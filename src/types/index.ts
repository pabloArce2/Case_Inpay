export type PaymentStatus = "Completed" | "Pending" | "Failed"

export interface Payment {
    id: string
    amount: number
    currency: string
    date: string
    status: PaymentStatus
    recipient: string
}

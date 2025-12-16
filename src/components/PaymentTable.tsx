import React from "react"
import type { Payment } from "@/types"
import { Table, Tag } from "antd"
import type { TableProps } from "antd"

interface PaymentTableProps {
    data: Payment[]
    loading?: boolean
}

export const PaymentTable: React.FC<PaymentTableProps> = ({ data, loading }) => {
    const columns: TableProps<Payment>["columns"] = [
        {
            title: "ID",
            dataIndex: "id",
            key: "id",
            width: 120,
        },
        {
            title: "Recipient",
            dataIndex: "recipient",
            key: "recipient",
            render: (text) => <span className="font-medium">{text}</span>,
        },
        {
            title: "Date",
            dataIndex: "date",
            key: "date",
            sorter: (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
            render: (dateString) => new Date(dateString).toLocaleDateString(),
        },
        {
            title: "Amount",
            key: "amount",
            sorter: (a, b) => a.amount - b.amount,
            render: (_, record) => {
                const formatted = new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: record.currency,
                }).format(record.amount)

                return <span className="font-mono">{formatted}</span>
            },
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
            render: (status) => {
                let color = "default"
                if (status === "Completed") color = "green"
                if (status === "Pending") color = "orange"
                if (status === "Failed") color = "red"

                return (
                    <Tag color={color} key={status}>
                        {status.toUpperCase()}
                    </Tag>
                )
            },
        },
    ]

    return (
        <Table<Payment>
            columns={columns}
            dataSource={data}
            loading={loading}
            rowKey="id"
            pagination={{ pageSize: 8 }}
            scroll={{
                y: 500,
                x: "max-content",
            }}
        />
    )
}

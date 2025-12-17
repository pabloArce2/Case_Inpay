import React, { useMemo } from "react"
import type { Payment } from "@/types"
import { ArrowDownOutlined, ArrowUpOutlined, DollarCircleOutlined, FilterOutlined } from "@ant-design/icons"
import { Card, Col, Divider, Row, Select, Space, Statistic, Typography } from "antd"

import { cn } from "@/lib/utils"

const { Title, Text } = Typography

interface PaymentsSidebarProps {
    className?: string
    data: Payment[]
    onSortChange?: (type: "amount" | "date", order: "asc" | "desc") => void
}

export const PaymentsSidebar: React.FC<PaymentsSidebarProps> = ({ className, data, onSortChange }) => {
    const stats = useMemo(() => {
        const completed = data.filter((p) => p.status === "Completed").length
        const failed = data.filter((p) => p.status === "Failed").length
        const totalAmount = data.reduce((acc, curr) => acc + (curr.amount || 0), 0)

        return { completed, failed, totalAmount }
    }, [data])

    return (
        <div
            className={cn("flex flex-col", className)}
            style={{
                minHeight: "calc(100vh - 210px)",
                maxHeight: "calc(100vh - 210px)",
                overflowY: "auto",
            }}
        >
            <Card
                title={
                    <Space>
                        <FilterOutlined />
                        <span>Filters</span>
                    </Space>
                }
                className="w-full border-slate-200 p-6 shadow-lg"
                styles={{
                    header: {
                        backgroundColor: "#f9fafb",
                        borderBottom: "1px solid #e5e7eb",
                    },
                }}
            >
                <div className="flex flex-col gap-4">
                    <div>
                        <Text strong type="secondary" className="mb-1 block text-xs uppercase">
                            Sort by Amount
                        </Text>
                        <Select
                            placeholder="Select order"
                            className="w-full"
                            allowClear
                            onChange={(value) => onSortChange?.("amount", value)}
                            options={[
                                { value: "asc", label: "Low to High", icon: <ArrowUpOutlined /> },
                                { value: "desc", label: "High to Low", icon: <ArrowDownOutlined /> },
                            ]}
                        />
                    </div>

                    <div>
                        <Text strong type="secondary" className="mb-1 block text-xs uppercase">
                            Sort by Date
                        </Text>
                        <Select
                            placeholder="Select order"
                            className="w-full"
                            allowClear
                            onChange={(value) => onSortChange?.("date", value)}
                            options={[
                                { value: "desc", label: "Newest First" },
                                { value: "asc", label: "Oldest First" },
                            ]}
                        />
                    </div>
                </div>
            </Card>

            <Divider className="bg-amber-50" style={{ margin: "12px 0" }} />

            <Card
                title={
                    <Space>
                        <DollarCircleOutlined />
                        <span>Summary</span>
                    </Space>
                }
                className="w-full border-slate-200 p-2 shadow-lg"
                styles={{
                    header: { backgroundColor: "#f9fafb", borderBottom: "1px solid #e5e7eb" },
                }}
            >
                <Text strong type="secondary" className="mb-4 block text-xs uppercase">
                    Overview
                </Text>

                <div className="flex gap-2">
                    <Statistic
                        title="Completed"
                        value={stats.completed}
                        valueStyle={{ color: "#3f8600" }}
                        prefix={<ArrowUpOutlined />}
                    />
                    <Statistic
                        title="Failed"
                        value={stats.failed}
                        valueStyle={{ color: "#cf1322" }}
                        prefix={<ArrowDownOutlined />}
                    />
                </div>

                <Divider style={{ margin: "12px 0" }} />

                <div>
                    <Statistic title="Total Volume" value={stats.totalAmount} precision={2} prefix="$" />
                </div>
            </Card>
        </div>
    )
}

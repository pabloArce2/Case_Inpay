import React, { useMemo } from "react"
import type { Payment } from "@/types"
import { CheckCircleOutlined, CloseCircleOutlined, DollarCircleOutlined, FilterOutlined } from "@ant-design/icons"
import { Card, DatePicker, Divider, InputNumber, Select, Space, Statistic, Typography } from "antd"

import { cn } from "@/lib/utils"

const { Text } = Typography

export interface PaymentFilters {
    amount?: number
    amountOperator?: "gt" | "lt"
    states?: string[]
    date?: string | null
}

interface PaymentsSidebarProps {
    className?: string
    data: Payment[]
    onFilterChange: (filters: PaymentFilters) => void
    filters: PaymentFilters
}

export const PaymentsSidebar: React.FC<PaymentsSidebarProps> = ({ className, data, onFilterChange, filters }) => {
    const stats = useMemo(() => {
        const completed = data.filter((p) => p.status === "Completed").length
        const failed = data.filter((p) => p.status === "Failed").length
        const totalAmount = data.reduce((acc, curr) => acc + (curr.amount || 0), 0)

        return { completed, failed, totalAmount }
    }, [data])

    const handleFilterUpdate = (update: Partial<PaymentFilters>) => {
        onFilterChange({ ...filters, ...update })
    }

    return (
        <div
            className={cn("flex flex-col gap-4", className)}
            style={{ maxHeight: "calc(100vh - 210px)", overflowY: "auto" }}
        >
            <Card
                title={
                    <Space>
                        <FilterOutlined />
                        <span>Filters</span>
                    </Space>
                }
                className="w-full border-slate-200 shadow-lg"
                styles={{ header: { backgroundColor: "#f9fafb" } }}
            >
                <div className="flex flex-col gap-6">
                    <div>
                        <Text strong type="secondary" className="mb-2 block text-[10px] uppercase tracking-wider">
                            By Amount
                        </Text>
                        <Space.Compact className="w-full">
                            <Select
                                defaultValue="gt"
                                style={{ width: "40%" }}
                                value={filters.amountOperator}
                                onChange={(val) => handleFilterUpdate({ amountOperator: val as "gt" | "lt" })}
                            >
                                <Select.Option value="gt">{">"} More</Select.Option>
                                <Select.Option value="lt">{"<"} Less</Select.Option>
                            </Select>
                            <InputNumber
                                placeholder="Value"
                                className="w-full"
                                value={filters.amount}
                                onChange={(val) => handleFilterUpdate({ amount: val ?? undefined })}
                            />
                        </Space.Compact>
                    </div>

                    <div>
                        <Text strong type="secondary" className="mb-2 block text-[10px] uppercase tracking-wider">
                            By State
                        </Text>
                        <Select
                            mode="multiple"
                            placeholder="Select states"
                            className="w-full"
                            allowClear
                            value={filters.states}
                            onChange={(val) => handleFilterUpdate({ states: val })}
                            options={[
                                { value: "Completed", label: "Completed" },
                                { value: "Failed", label: "Failed" },
                                { value: "Pending", label: "Pending" },
                            ]}
                        />
                    </div>

                    <div>
                        <Text strong type="secondary" className="mb-2 block text-[10px] uppercase tracking-wider">
                            By Date
                        </Text>
                        <DatePicker
                            className="w-full"
                            onChange={(date) =>
                                handleFilterUpdate({ date: date ? date.format("YYYY-MM-DD") : null })
                            }
                        />
                    </div>
                </div>
            </Card>

            <Card
                title={
                    <Space>
                        <DollarCircleOutlined />
                        <span>Summary</span>
                    </Space>
                }
                className="w-full border-slate-200 shadow-lg"
                styles={{ header: { backgroundColor: "#f9fafb" } }}
            >
                <div className="mb-4 flex justify-between gap-2">
                    <Statistic
                        title="Completed"
                        value={stats.completed}
                        valueStyle={{ color: "#3f8600", fontSize: "18px" }}
                        prefix={<CheckCircleOutlined style={{ fontSize: "14px" }} />}
                    />
                    <Statistic
                        title="Failed"
                        value={stats.failed}
                        valueStyle={{ color: "#cf1322", fontSize: "18px" }}
                        prefix={<CloseCircleOutlined style={{ fontSize: "14px" }} />}
                    />
                </div>
                <Divider style={{ margin: "12px 0" }} />
                <Statistic title="Total Volume" value={stats.totalAmount} precision={2} prefix="$" />
            </Card>
        </div>
    )
}

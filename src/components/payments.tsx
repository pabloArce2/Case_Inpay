import React from "react";

interface PaymentProps {
  className?: string;
}

const Payments: React.FC<PaymentProps> = ({ className }) => {
  return <div className={className}>Payments Component</div>;
};

export default Payments;

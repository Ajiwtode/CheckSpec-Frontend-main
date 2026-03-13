import React, { useEffect } from "react";
import { subscriptionService } from "../purchasePlanApi";
import { Link } from "react-router-dom";
import { formatDateToDDMMYYYY } from "@/utils/dateFormats";


export default function SubscriptionBilling() {
    const [currentplan, setCurrentPlan] = React.useState<any>(null);
    const [billingHistory, setBillingHistory] = React.useState<any[]>([]);
    const fetchBillingData = async () => {
        try {
            const result = await subscriptionService.getPurchasedHistory()
            setBillingHistory(result.data.previous_plans);
            setCurrentPlan(result.data.current_plan);
            console.log("Billing Data:", result.data.previous_plans);

        } catch (error) {
            setCurrentPlan(null)
            setBillingHistory([]);

            console.log("error", error);
        }
    }

    useEffect(() => {
        fetchBillingData();
    }, []);

    const downloadInvoice = async (id: string) => {
        try {
            const result = await subscriptionService.getInvoice(id);

            const invoicePdfUrl = result.data.hosted_invoice_url;

            if (!invoicePdfUrl) {
                throw new Error("Invoice PDF not found");
            }

            // ✅ Open Stripe-hosted invoice PDF
            window.open(invoicePdfUrl, "_blank");
        } catch (error) {
            console.error("Invoice download error:", error);
        }
    };




    return (
        <div className="container my-5">
            <h3 className="mb-4">Subscription & Billing</h3>

            {/* Current Plan */}
            {currentplan ? (
                <div className="card mb-4">
                    <div className="card-body">
                        <h5 className="card-title">Current Plan</h5>
                        <p className="mb-1">
                            <strong>Plan:</strong> {currentplan?.plan_name}{" "}
                            <span className="badge bg-success">Active</span>
                        </p>
                        <p className="mb-2">
                            <strong>Renewal Date:</strong> {formatDateToDDMMYYYY(currentplan?.end_date)}
                        </p>
                        <div>
                            <Link to="/purchase-plan" className="btn btn-primary btn-sm me-2">Upgrade</Link>
                            {/* <button className="btn btn-secondary btn-sm me-2">Downgrade</button>
                            <button className="btn btn-danger btn-sm">Cancel</button> */}
                        </div>
                    </div>
                </div>
            ) : (
                <div className="card mb-4">
                    <div className="card-body text-center">
                        <h5 className="card-title">No Active Subscription</h5>
                        <p className="text-muted mb-3">
                            You do not have an active subscription plan. Please subscribe to enjoy our services.
                        </p>
                        <Link to="/pricing" className="btn btn-primary btn-sm">
                            Buy Subscription
                        </Link>
                    </div>
                </div>
            )}
            {/* Payment Method */}
            {/* <div className="card mb-4">
                <div className="card-body">
                    <h5 className="card-title">Payment Method</h5>
                    <p className="mb-2">Visa ending in <strong>4242</strong></p>
                    <button className="btn btn-outline-primary btn-sm">
                        Update Payment Method
                    </button>
                </div>
            </div> */}

           {/* Billing History */}
            <div className="card">
                <div className="card-body">
                    <h5 className="card-title">Invoices & Payment History</h5>
                    
                    {/* Desktop Table View */}
                    <div className="table-responsive mt-3 d-none d-md-block">
                        <table className="table table-sm">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Plan</th>
                                    <th>Amount</th>
                                    <th>Invoice</th>
                                </tr>
                            </thead>
                            <tbody>
                                {billingHistory.map((history, index) => (
                                    <tr key={index + 1}>
                                        <td>{formatDateToDDMMYYYY(history?.created_at)}</td>
                                        <td>{history?.plan_name}</td>
                                        <td>${history?.plan_price}</td>
                                        <td>
                                            <button className="btn btn-primary btn-sm" onClick={() => downloadInvoice(history.id)}>Download</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile Card View */}
                    <div className="d-md-none mt-3">
                        {billingHistory.map((history, index) => (
                            <div key={index + 1} className="card mb-3">
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                        <div>
                                            <small className="text-muted">Date</small>
                                            <div>{formatDateToDDMMYYYY(history?.created_at)}</div>
                                        </div>
                                        <div className="text-end">
                                            <small className="text-muted">Amount</small>
                                            <div className="fw-bold">${history?.plan_price}</div>
                                        </div>
                                    </div>
                                    <div className="mb-2">
                                        <small className="text-muted">Plan</small>
                                        <div>{history?.plan_name}</div>
                                    </div>
                                    <button className="btn btn-primary btn-sm w-100" onClick={() => downloadInvoice(history.id)}>
                                        Download Invoice
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

    </div>
    );
}

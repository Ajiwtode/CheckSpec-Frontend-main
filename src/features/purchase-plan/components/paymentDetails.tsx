import React, { useState, useEffect } from "react";
import { Elements, AddressElement } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useLocation, useNavigate } from "react-router-dom";
import PaymentForm from "./PaymentForm";

interface Address {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postal_code: string;
    country: string;
}

interface BillingInfo {
    name: string;
    address: Address;
}

interface SubscriptionData {
    id: string;
    stripe_plan_id: string;
    name: string;
    price: number;
    scan_limit?: number;
    token_limit?: number;
    defect_limit?: string;
    license?: string;
    description?: string;
}

// Fix: Use VITE_ prefix for Stripe key
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const PaymentDetails: React.FC = () => {
    const navigate = useNavigate()
    const location = useLocation();
    const [cardType, setCardType] = useState<string>("");
    const [selectedSubscriptionData, setSelectedSubscriptionData] = useState<SubscriptionData>({} as SubscriptionData);
    const [billingInfo, setBillingInfo] = useState<BillingInfo>({
        name: "Jane Doe",
        address: {
            line1: "354 Oyster Point Blvd",
            line2: "",
            city: "South San Francisco",
            state: "CA",
            postal_code: "94080",
            country: "US",
        },
    });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    useEffect(() => {
        setSelectedSubscriptionData(location.state as SubscriptionData);
    }, [location.state]);
    console.log("location", location.state)

    const handleCardTypeChange = (type: string) => setCardType(type);

    const validateAddress = (address: BillingInfo) => {
        const validationErrors: { [key: string]: string } = {};
        if (!address.name) validationErrors.name = "Name is required.";
        if (!address.address.line1) validationErrors.line1 = "Address line 1 is required.";
        if (!address.address.city) validationErrors.city = "City is required.";
        if (!address.address.postal_code) validationErrors.postal_code = "Postal code is required.";
        if (!address.address.country) validationErrors.country = "Country is required.";
        return validationErrors;
    };

    // Fix: Robust AddressElement change handler
    const handleAddressChange = (event: any) => {
        const value = event?.value ?? {};
        setBillingInfo({
            name: value.name ?? "",
            address: {
                line1: value.address?.line1 ?? "",
                line2: value.address?.line2 ?? "",
                city: value.address?.city ?? "",
                state: value.address?.state ?? "",
                postal_code: value.address?.postal_code ?? "",
                country: value.address?.country ?? "",
            },
        });
        setErrors(validateAddress({
            name: value.name ?? "",
            address: value.address ?? { line1: "", city: "", postal_code: "", country: "" }
        }));
    };

    return (
        <Elements stripe={stripePromise}>
            <div className="container my-4">
                <div className="d-flex align-items-center mb-4">
                   <button
                    className='btn btn-secondary back-btn'
                    data-hide-in-pdf="true"
                    onClick={() => navigate(-1)}
                    >
                    <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='14'
                        height='14'
                        fill='none'
                        viewBox='0 0 24 24'
                        stroke='currentColor'
                        strokeWidth='2'
                    >
                        <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        d='M10 19l-7-7m0 0l7-7m-7 7h18'
                        />
                    </svg>
                    </button>
                    <h3 className="mb-1 ms-2">Payment Details</h3>
                </div>

                <div className="row">
                    {/* Left Column */}
                    <div className="col-lg-7 mb-4">
                        {/* Billing Info */}
                        <div className="card mb-4">
                            <div className="card-header">Billing Information</div>
                            <div className="card-body">
                                <AddressElement
                                    options={{ mode: "shipping", defaultValues: billingInfo }}
                                    onChange={handleAddressChange}
                                />
                                {Object.keys(errors).length > 0 && (
                                    <div className="text-danger mt-2">
                                        {Object.values(errors).map((error, i) => (
                                            <p key={i} className="mb-1">{error}</p>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Payment Details */}
                        <div className="card">
                            <div className="card-header">Payment Details</div>
                            <div className="card-body">
                                <ul className="nav nav-pills mb-3">
                                    <li className="nav-item">
                                        <button
                                            className={`nav-link ${cardType === "debit-card" ? "active" : ""}`}
                                            onClick={() => handleCardTypeChange("debit-card")}
                                        >
                                            Debit Card
                                        </button>
                                    </li>
                                    <li className="nav-item">
                                        <button
                                            className={`nav-link ${cardType === "credit-card" ? "active" : ""}`}
                                            onClick={() => handleCardTypeChange("credit-card")}
                                        >
                                            Credit Card
                                        </button>
                                    </li>
                                </ul>

                                {cardType && Object.keys(errors).length === 0 && (
                                    <PaymentForm
                                        cardType={cardType}
                                        selectedSubscriptionData={selectedSubscriptionData}
                                        billingInfo={billingInfo}
                                    />
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="col-lg-5">
                        <div className="card">
                            <div className="card-header">Order Summary</div>
                            <div className="card-body">
                                <div className="mb-3">
                                    <input type="checkbox" defaultChecked disabled className="me-2" />
                                    {selectedSubscriptionData?.name}
                                </div>

                                <ul className="list-unstyled mb-3">
                                    <li>License: {selectedSubscriptionData?.license}</li>
                                    <li>Scan Limit: {selectedSubscriptionData?.scan_limit}</li>
                                    <li>Token Limit: {selectedSubscriptionData?.token_limit}</li>
                                    <li>Defect Limit: {selectedSubscriptionData?.defect_limit}</li>
                                </ul>
                                <p className="small text-muted mb-3">
                                    Note: {selectedSubscriptionData?.description}
                                </p>

                                <div className="table-responsive mb-3">
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th>Description</th>
                                                <th>Price</th>
                                                <th>Total</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>{selectedSubscriptionData?.name}</td>
                                                <td>${selectedSubscriptionData?.price}</td>
                                                <td>${selectedSubscriptionData?.price}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>

                                <ul className="list-unstyled">
                                    <li>Subtotal: <span>${selectedSubscriptionData?.price}</span></li>
                                    <li className="fw-bold">Total Amount: <span>${selectedSubscriptionData?.price}</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Elements>
    );
};

export default PaymentDetails;

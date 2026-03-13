import React, { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { subscriptionService } from "../purchasePlanApi";
import { loginUser } from "../../../utils/localStorage";
import { showToast } from "../../../utils/toastr/ToastNotification";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../../context/UserContext";
import PaymentSuccessModal from "./PaymentSuccessModal";

interface BillingInfo {
  name: string;
  address: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postal_code: string;
    country: string;
  };
}

interface SubscriptionData {
  id: string;
  stripe_price_id: string;
  name: string;
  price: number;
}

interface PaymentFormProps {
  cardType: string;
  selectedSubscriptionData: SubscriptionData;
  billingInfo: BillingInfo;
}

const PaymentForm: React.FC<PaymentFormProps> = ({
  cardType,
  selectedSubscriptionData,
  billingInfo,
}) => {
  const { setHasPurchasedPlan } = useUser()
  const stripe = useStripe();
  const elements = useElements();
  const user = loginUser();
  const navigate = useNavigate();

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);


  useEffect(() => {
    const cardElement = elements?.getElement(CardElement);
    if (!cardElement) return;

    const handleChange = (event: any) => {
      setError(event.error ? event.error.message : null);
    };

    cardElement.on("change", handleChange);
    return () => {
      cardElement.off("change", handleChange);
    };
  }, [elements]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError(null);

    try {
      // 1️⃣ Create PaymentMethod ONCE
      const { error: pmError, paymentMethod } =
        await stripe.createPaymentMethod({
          type: "card",
          card: elements.getElement(CardElement)!,
          billing_details: {
            name: billingInfo.name,
            address: billingInfo.address,
          },
        });

      if (pmError || !paymentMethod) {
        throw new Error(pmError?.message || "Payment method error");
      }

      console.log("✅ PM created:", paymentMethod.id);

      // 2️⃣ Create subscription (backend)
      const payload = {
        user_id: user?.id,
        plan_id: selectedSubscriptionData.stripe_price_id,
        payment_method_id: paymentMethod.id, // ✅ keep this
      };

      const response = await subscriptionService.purchaseSubscription(payload);

      if (response.status !== 201) {
        throw new Error("Failed to create subscription");
      }

      const clientSecret = response.data.client_secret;
      if (!clientSecret) {
        throw new Error("Client secret missing");
      }

      // 3️⃣ Confirm payment (NO card element again)
      const result = await stripe.confirmCardPayment(clientSecret);

      if (result.error) {
        throw new Error(result.error.message);
      }

      if (result.paymentIntent?.status === "succeeded") {
        console.log("🎉 Subscription activated");
        setSuccess(true);
        setHasPurchasedPlan(true);
        setShowSuccessModal(true);
        //navigate(-1);
      }
    } catch (err: any) {
      console.error("❌ Payment error:", err);
      setError(err.message || "Payment failed");
    } finally {
      setLoading(false);
    }
  };
  const handleModalClose = () => {
  setShowSuccessModal(false);
  navigate(-1);
};
  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="card-element" className="form-label">
          Card Details
        </label>
        <div className="form-control p-2">
          <CardElement id="card-element" />
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {/* {success && (
        <div className="alert alert-success">
          Subscription payment successful!
        </div>
      )} */}

      <button
        type="submit"
        className="btn btn-primary w-100"
        disabled={!stripe || loading}
      >
        {loading ? "Processing..." : `Pay with ${cardType}`}
      </button>
       <PaymentSuccessModal 
        show={showSuccessModal} 
        onClose={handleModalClose} 
        planData={selectedSubscriptionData}
      />
    </form>
  );
};

export default PaymentForm;

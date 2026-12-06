import React, { useState, useEffect, useRef } from "react";
import { useLoading } from "../../../contexts/LoadingContext";
import { useToast } from "../../../contexts/ToastContext";
import { Badge, Button, DateTime, DateTimeFormats } from "../../../design/components";
import { ConfirmDialog } from "../../../design/components/overlay";
import {
  ButtonVariants,
  BadgeVariants,
  ComponentSizes,
} from "../../../design/constants";
import { IAccess, IProduct, ISubscription, IPurchase } from "..";
import { PaymentController } from "..";
import { CheckoutDialog } from "../components";
import { AnalyticsService } from "../../../services";
import { useTranslate, AppLocales } from "../../../locales";
import { useAccess } from "../../../hooks";

export const PaymentPage: React.FC = () => {
  const t = useTranslate();
  const { hasAccess: hasEntitlementAccess, refresh: refreshAccesses } = useAccess();
  const { setLoading } = useLoading();
  const { success, error } = useToast();
  const [products, setProducts] = useState<IProduct[]>([]);
  const [subscriptions, setSubscriptions] = useState<ISubscription[]>([]);
  const [purchases, setPurchases] = useState<IPurchase[]>([]);
  const [accesses, setAccesses] = useState<IAccess[]>([]);
  const [cancelTargetId, setCancelTargetId] = useState<string | null>(null);
  const [checkoutProduct, setCheckoutProduct] = useState<IProduct | null>(null);
  const viewedProductIds = useRef(new Set<string>());

  const fetchData = React.useCallback(async () => {
    setLoading(true);
    const [productsResult, subscriptionsResult, purchasesResult, accessesResult] =
      await Promise.all([
        PaymentController.getProducts(),
        PaymentController.getSubscriptions(),
        PaymentController.getPurchases(),
        PaymentController.getActiveAccesses(),
      ]);

    if (productsResult.success && productsResult.products) {
      setProducts(productsResult.products);
      productsResult.products.forEach((product) => {
        if (viewedProductIds.current.has(product.id)) return;
        viewedProductIds.current.add(product.id);
        void AnalyticsService.logViewProduct(product.id, product.name);
      });
    }

    if (subscriptionsResult.success && subscriptionsResult.subscriptions) {
      setSubscriptions(subscriptionsResult.subscriptions);
    }

    if (purchasesResult.success && purchasesResult.purchases) {
      setPurchases(purchasesResult.purchases);
    }

    if (accessesResult.success && accessesResult.accesses) {
      setAccesses(accessesResult.accesses);
    }

    setLoading(false);
  }, [setLoading]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void fetchData();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [fetchData]);

  const handleCheckout = async (productId: string) => {
    setLoading(true);
    const result = await PaymentController.createCheckout(productId);
    setLoading(false);

    if (result.success) {
      if (result.freeAccessGranted) {
        success("Free access claimed successfully! 🎉");
        await Promise.all([fetchData(), refreshAccesses()]);
        return;
      }

      if (result.checkoutUrl) {
        success("Redirecting to checkout...");
        window.location.assign(result.checkoutUrl);
        return;
      }
    }

    error(result.error || "Failed to process checkout");
  };

  const handleCancel = async (subscriptionId: string) => {
    setLoading(true);
    const result = await PaymentController.cancelSubscription(subscriptionId);
    setLoading(false);

    if (result.success) {
      success(result.message || "Subscription canceled successfully");
      await fetchData();
    } else {
      error(result.error || "Failed to cancel subscription");
    }
  };

  const handleResume = async (subscriptionId: string) => {
    setLoading(true);
    const result = await PaymentController.resumeSubscription(subscriptionId);
    setLoading(false);

    if (result.success) {
      success(result.message || "Subscription resumed successfully");
      await fetchData();
    } else {
      error(result.error || "Failed to resume subscription");
    }
  };

  const getPurchaseCount = (productId: string) => {
    return purchases.filter((t) => t.product_id === productId && t.paid)
      .length;
  };

  const hasActiveAccess = (productId: string) => {
    return (
      hasEntitlementAccess(productId) ||
      accesses.some((a) => a.product_id === productId && a.active)
    );
  };

  const isLiveSubscription = (subscription: ISubscription) => {
    if (!subscription.active || subscription.ended_at) return false;
    if (
      subscription.provider === "myanmyanpay" &&
      subscription.current_period_end &&
      new Date(subscription.current_period_end).getTime() <= Date.now()
    ) {
      return false;
    }
    return true;
  };

  const getActiveSubscription = (productId: string) => {
    return subscriptions.find(
      (s) =>
        s.product_id === productId &&
        isLiveSubscription(s) &&
        !s.canceled_at,
    );
  };

  const getCanceledSubscription = (productId: string) => {
    return subscriptions.find(
      (s) =>
        s.product_id === productId &&
        isLiveSubscription(s) &&
        s.canceled_at,
    );
  };

  const getFullyCanceledSubscription = (productId: string) => {
    return subscriptions.find(
      (s) => s.product_id === productId && s.status === "canceled",
    );
  };

  const anyActiveSubscription = subscriptions.find((s) =>
    isLiveSubscription(s),
  );

  const renderProductActions = (product: IProduct) => {
    const isFree = product.free || product.unit_amount === 0;
    const hasAccess = hasActiveAccess(product.id);
    const activeSub = getActiveSubscription(product.id);
    const canceledSub = getCanceledSubscription(product.id);
    const fullyCanceledSub = getFullyCanceledSubscription(product.id);
    const purchaseCount = getPurchaseCount(product.id);

    // Free Product Flow
    if (isFree) {
      if (hasAccess) {
        return (
          <div className="space-y-2">
            <Badge variant={BadgeVariants.SUCCESS} size={ComponentSizes.MD}>
              ✅ Claimed
            </Badge>
          </div>
        );
      }

      return (
        <div className="space-y-2">
          <Button
            variant={ButtonVariants.PRIMARY}
            fullWidth
            size={ComponentSizes.MD}
            onClick={() => handleCheckout(product.id)}
          >
            Claim Now
          </Button>
        </div>
      );
    }

    // Active subscription
    if (activeSub) {
      const activeUntil = (
        <DateTime
          value={activeSub.current_period_end}
          format={DateTimeFormats.DATE}
          fallback="end of period"
        />
      );
      const isStripe = !activeSub.provider || activeSub.provider === "stripe";

      return (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Badge variant={BadgeVariants.SUCCESS} size={ComponentSizes.MD}>
              ✅ Active Subscription
            </Badge>
          </div>
          <p className="text-xs text-base-content/60">
            {isStripe ? "Next billing:" : "Active until:"} {activeUntil}
          </p>
          {isStripe ? (
            <Button
              variant={ButtonVariants.SECONDARY}
              fullWidth
              size={ComponentSizes.SM}
              onClick={() => setCancelTargetId(activeSub.id)}
            >
              {t(AppLocales.Payment.CancelSubscription)}
            </Button>
          ) : activeSub.provider !== "myanmyanpay" ? (
            <p className="text-xs text-base-content/60">
              Manage renewal in {activeSub.provider === "app_store" ? "App Store" : "Google Play"} settings.
            </p>
          ) : null}
        </div>
      );
    }

    // Canceled but still active (scheduled for cancellation)
    if (canceledSub) {
      const activeUntil = (
        <DateTime
          value={canceledSub.current_period_end}
          format={DateTimeFormats.DATE}
          fallback="end of period"
        />
      );
      const isStripe = !canceledSub.provider || canceledSub.provider === "stripe";

      return (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Badge variant={BadgeVariants.WARNING} size={ComponentSizes.MD}>
              ⏳ Canceled (active until {activeUntil})
            </Badge>
          </div>
          {isStripe && (
            <Button
              variant={ButtonVariants.SECONDARY}
              fullWidth
              size={ComponentSizes.SM}
              onClick={() => handleResume(canceledSub.id)}
            >
              {t(AppLocales.Payment.ResumeSubscription)}
            </Button>
          )}
        </div>
      );
    }

    // Already subscribed on another recurring plan (prevent accidental double-buy)
    if (product.recurring && !activeSub && !canceledSub && anyActiveSubscription) {
      return (
        <div className="space-y-2">
          <div className="flex items-center justify-center rounded-xl border border-base-300 bg-base-200/60 px-3 py-2.5 text-xs font-semibold text-base-content/75">
            You already have an active plan
          </div>
        </div>
      );
    }

    // Fully canceled (ended) - can subscribe again
    if (fullyCanceledSub) {
      return (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Badge variant={BadgeVariants.ERROR} size={ComponentSizes.MD}>
              ❌ Subscription Ended
            </Badge>
          </div>
          <Button
            variant={ButtonVariants.PRIMARY}
            fullWidth
            size={ComponentSizes.MD}
            onClick={() => setCheckoutProduct(product)}
          >
            {t(AppLocales.Payment.SubscribeNow)}
          </Button>
        </div>
      );
    }

    // One-time credit pack previously purchased (allow top-up purchase anytime)
    if (!product.recurring && purchaseCount > 0) {
      return (
        <div className="space-y-3">
          <Button
            variant={ButtonVariants.PRIMARY}
            fullWidth
            size={ComponentSizes.MD}
            onClick={() => setCheckoutProduct(product)}
          >
            Buy Again
          </Button>
          <p className="text-xs text-base-content/60 text-center">
            Purchased {purchaseCount} time{purchaseCount > 1 ? "s" : ""}
          </p>
        </div>
      );
    }

    // Available for purchase
    return (
      <div className="space-y-2">
        <Button
          variant={ButtonVariants.PRIMARY}
          fullWidth
          size={ComponentSizes.MD}
          onClick={() => setCheckoutProduct(product)}
        >
          {product.recurring ? t(AppLocales.Payment.SubscribeNow) : "Buy Now"}
        </Button>
      </div>
    );
  };

  return (
    <>
      <div className="text-center space-y-2 mb-8">
        <h1 className="text-3xl font-bold font-primary text-base-content">
          Choose Your Plan
        </h1>
        <p className="text-body-m text-base-content/70">
          Select the option that works best for you
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto w-full">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-base-100/70 border border-base-300 rounded-2xl p-6 shadow-xl backdrop-blur-md flex flex-col justify-between hover:border-primary/40 transition-colors"
          >
            <div>
              <h3 className="text-xl font-bold font-primary text-base-content">
                {product.name}
              </h3>
              <p className="text-body-s text-base-content/70 mt-1">
                {product.description}
              </p>

              {/* Active Plan Status Banner */}
              {hasActiveAccess(product.id) && (
                <div className="mt-4 p-3 rounded-xl bg-success/10 border border-success/30 flex items-center gap-2">
                  <span className="text-success text-base">✓</span>
                  <div className="text-xs font-bold text-success">
                    Active Plan
                  </div>
                </div>
              )}

              <div className="mt-4 mb-6">
                <span className="text-3xl font-extrabold text-base-content">
                  {product.price}
                </span>
                <span className="text-body-s text-base-content/60 ml-2">
                  {product.recurring
                    ? `/${product.period_label}`
                    : " (one-time)"}
                </span>
              </div>
            </div>

            <div>
              <div className="border-t border-base-300 my-4" />
              {renderProductActions(product)}
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog
        isOpen={cancelTargetId !== null}
        onClose={() => setCancelTargetId(null)}
        onConfirm={() => {
          if (cancelTargetId) {
            handleCancel(cancelTargetId);
            setCancelTargetId(null);
          }
        }}
        title="Cancel Subscription"
        message="Your subscription will remain active until the end of the billing period. Are you sure you want to cancel?"
        confirmLabel="Cancel Subscription"
        cancelLabel="Keep Subscription"
        isDestructive={true}
      />

      <CheckoutDialog
        isOpen={checkoutProduct !== null}
        product={checkoutProduct}
        onClose={() => setCheckoutProduct(null)}
        onSuccess={() => void fetchData()}
      />
    </>
  );
};

export default PaymentPage;


import { useEffect, useRef, useState } from "react";
import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
  ArrowRight,
  MessageCircle,
  UtensilsCrossed,
  ChevronDown,
} from "lucide-react";
import type { CartItem } from "../data/menuData";

interface CartDrawerProps {
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: number, change: number) => void;
  onRemove: (id: number) => void;
}

const WHATSAPP_NUMBER = "2348168607852";

function CartDrawer({
  items,
  onClose,
  onUpdateQuantity,
  onRemove,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderType, setOrderType] = useState("Delivery");
  const [address, setAddress] = useState("");
  const [instructions, setInstructions] = useState("");

  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [canScrollDown, setCanScrollDown] = useState(false);

  const updateScrollIndicator = () => {
    const element = scrollRef.current;

    if (!element) return;

    const hasMoreContent =
      element.scrollHeight > element.clientHeight + 10;

    const isNearBottom =
      element.scrollTop + element.clientHeight >=
      element.scrollHeight - 10;

    setCanScrollDown(hasMoreContent && !isNearBottom);
  };

  useEffect(() => {
    updateScrollIndicator();

    const scrollElement = scrollRef.current;
    const contentElement = contentRef.current;

    if (!scrollElement || !contentElement) return;

    const observer = new ResizeObserver(() => {
      updateScrollIndicator();
    });

    observer.observe(scrollElement);
    observer.observe(contentElement);

    return () => observer.disconnect();
  }, [items.length, orderType]);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const cartCount = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const formatPrice = (price: number) =>
    `₦${price.toLocaleString("en-NG")}`;

  const handleCheckout = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!WHATSAPP_NUMBER) {
      alert("WhatsApp checkout is not configured yet.");
      return;
    }

    const message = [
      "Hello MP Meal! I'd like to place an order.",
      "",
      "*CUSTOMER DETAILS*",
      `Name: ${customerName}`,
      `Phone: ${customerPhone}`,
      `Order type: ${orderType}`,
      ...(orderType === "Delivery" ? [`Address: ${address}`] : []),
      "",
      "*ORDER DETAILS*",
      ...items.map(
        (item) =>
          `${item.name} x ${item.quantity} - ${formatPrice(
            item.price * item.quantity
          )}`
      ),
      "",
      `*Subtotal: ${formatPrice(subtotal)}*`,
      ...(instructions ? ["", `Instructions: ${instructions}`] : []),
      "",
      "Please confirm availability and any delivery charges. Thank you!",
    ].join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="ml-auto flex h-dvh w-full max-w-md flex-col overflow-hidden bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="z-10 flex shrink-0 items-center justify-between border-b border-gray-100 bg-white px-5 py-5">
          <div>
            <div className="flex items-center gap-2">
              <ShoppingBag className="text-orange-500" size={21} />
              <h2 className="text-xl font-bold text-gray-900">
                Your Order
              </h2>
            </div>

            <p className="mt-1 text-sm text-gray-500">
              {cartCount} {cartCount === 1 ? "item" : "items"} selected
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="rounded-full bg-gray-100 p-2 transition hover:bg-gray-200"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable content area */}
        <div className="relative min-h-0 flex-1 overflow-hidden">

          <div
            ref={scrollRef}
            onScroll={updateScrollIndicator}
            className="h-full overflow-y-auto overscroll-contain p-5"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            <div ref={contentRef} className="space-y-7 pb-6">

              {/* Empty cart */}
              {items.length === 0 ? (
                <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-orange-50">
                    <ShoppingBag size={42} className="text-orange-500" />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-gray-900">
                    Your cart is empty
                  </h3>

                  <p className="mt-2 max-w-xs text-sm leading-6 text-gray-500">
                    Looks like you haven't added anything yet.
                    Explore our menu and discover something delicious.
                  </p>

                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-orange-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-100 transition hover:bg-orange-600"
                  >
                    Explore menu
                    <ArrowRight size={17} />
                  </button>
                </div>
              ) : (
                <>
                  {/* Cart items */}
                  <section>
                    <div className="mb-5 flex items-center justify-between">
                      <h3 className="font-bold text-gray-900">
                        Order items
                      </h3>

                      <span className="text-xs font-medium text-gray-400">
                        {items.length} {items.length === 1 ? "meal" : "meals"}
                      </span>
                    </div>

                    <div className="space-y-5">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className="flex gap-4 border-b border-gray-100 pb-5"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-24 w-24 shrink-0 rounded-2xl object-cover"
                          />

                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-bold leading-5 text-gray-900">
                                {item.name}
                              </h4>

                              <button
                                type="button"
                                onClick={() => onRemove(item.id)}
                                aria-label={`Remove ${item.name}`}
                                className="shrink-0 rounded-lg p-1 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                              >
                                <Trash2 size={17} />
                              </button>
                            </div>

                            <p className="mt-1 text-sm font-semibold text-orange-600">
                              {formatPrice(item.price)}
                            </p>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="flex items-center gap-3 rounded-full border border-gray-200 p-1">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.id, -1)}
                                  aria-label={`Decrease ${item.name}`}
                                  className="rounded-full p-1.5 transition hover:bg-orange-50"
                                >
                                  <Minus size={13} />
                                </button>

                                <span className="min-w-4 text-center text-sm font-bold">
                                  {item.quantity}
                                </span>

                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.id, 1)}
                                  aria-label={`Increase ${item.name}`}
                                  className="rounded-full p-1.5 transition hover:bg-orange-50"
                                >
                                  <Plus size={13} />
                                </button>
                              </div>

                              <span className="text-sm font-bold text-gray-900">
                                {formatPrice(item.price * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Order summary */}
                  <section className="rounded-2xl bg-orange-50 p-5">
                    <h3 className="mb-4 font-bold text-gray-900">
                      Order summary
                    </h3>

                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Items ({cartCount})</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>

                    <div className="my-4 border-t border-orange-200" />

                    <div className="flex items-center justify-between">
                      <span className="font-bold text-gray-900">
                        Subtotal
                      </span>

                      <span className="text-xl font-extrabold text-orange-600">
                        {formatPrice(subtotal)}
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-5 text-gray-500">
                      Delivery charges, if applicable, will be confirmed by the restaurant.
                    </p>
                  </section>

                  {/* Customer details */}
                  <form
                    id="checkout-form"
                    onSubmit={handleCheckout}
                    className="space-y-5 border-t border-gray-100 pt-5"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <UtensilsCrossed size={18} className="text-orange-500" />
                        <h3 className="text-lg font-bold text-gray-900">
                          Delivery details
                        </h3>
                      </div>

                      <p className="mt-1 text-sm text-gray-500">
                        Tell us how to get your order to you.
                      </p>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Full name
                      </label>

                      <input
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Phone number
                      </label>

                      <input
                        required
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="Enter your phone number"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Order method
                      </label>

                      <div className="grid grid-cols-2 gap-3">
                        {["Delivery", "Pickup"].map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setOrderType(type)}
                            className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                              orderType === type
                                ? "border-orange-500 bg-orange-50 text-orange-600"
                                : "border-gray-200 text-gray-600 hover:border-orange-200"
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    {orderType === "Delivery" && (
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                          Delivery address
                        </label>

                        <textarea
                          required
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Enter your complete delivery address"
                          rows={3}
                          className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                        />
                      </div>
                    )}

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Additional instructions
                        <span className="ml-1 font-normal text-gray-400">
                          (Optional)
                        </span>
                      </label>

                      <textarea
                        value={instructions}
                        onChange={(e) => setInstructions(e.target.value)}
                        placeholder="Any special requests?"
                        rows={2}
                        className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                      />
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* Scroll hint and gradient */}
          {canScrollDown && items.length > 0 && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-white via-white/95 to-transparent pb-3 pt-12">
              <div className="flex animate-bounce items-center gap-2 rounded-full border border-orange-100 bg-white px-4 py-2 text-xs font-semibold text-orange-600 shadow-md">
                <span>Scroll to view order details</span>
                <ChevronDown size={15} />
              </div>
            </div>
          )}
        </div>

        {/* Fixed checkout footer */}
        {items.length > 0 && (
          <div className="z-10 shrink-0 border-t border-gray-100 bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-[0_-8px_20px_rgba(0,0,0,0.04)]">
            {WHATSAPP_NUMBER ? (
              <button
                type="submit"
                form="checkout-form"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-green-600 py-4 font-bold text-white shadow-lg shadow-green-100 transition hover:bg-green-700"
              >
                <MessageCircle size={20} />
                Continue on WhatsApp
              </button>
            ) : (
              <div className="rounded-xl bg-orange-50 p-4 text-center text-sm text-orange-800">
                Checkout is awaiting the restaurant's verified WhatsApp number.
              </div>
            )}

            <p className="mt-3 text-center text-xs text-gray-400">
              Your order details will be sent to MP Meal for confirmation.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;

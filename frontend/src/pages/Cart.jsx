import { useDispatch, useSelector } from "react-redux";
import { asyncupdateuser } from "../store/actions/userActions";
import { useState } from "react";

const rupeeFormatter = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});

const Cart = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.userReducer);
    const [error, setError] = useState("");
    const [checkoutMessage, setCheckoutMessage] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const cartItems = user.cart ?? [];
    const totalCost = cartItems.reduce(
        (total, item) =>
            total + Number(item.product.price) * Number(item.quantity),
        0,
    );

    const saveCart = async (copyUser) => {
        setCheckoutMessage("");
        setIsSaving(true);
        try {
            await dispatch(asyncupdateuser(user.id, copyUser));
            setError("");
        } catch {
            setError("Your cart could not be updated. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };

    const IncreaseQuantity = (index) => {
        if (isSaving) return;
        const copyUser = { ...user, cart: [...(user.cart ?? [])] };
        copyUser.cart[index] = {
            ...copyUser.cart[index],
            quantity: copyUser.cart[index].quantity + 1,
        };
        saveCart(copyUser);
    };

    const DecreaseQuantity = (index) => {
        if (isSaving) return;
        const copyUser = { ...user, cart: [...(user.cart ?? [])] };

        if (copyUser.cart[index].quantity === 1) {
            copyUser.cart.splice(index, 1);
        } else {
            copyUser.cart[index] = {
                ...copyUser.cart[index],
                quantity: copyUser.cart[index].quantity - 1,
            };
        }
        saveCart(copyUser);
    };

   
    return (
        <div className="cart-page p-5 h-screen">
            {error && <p className="mb-3 text-red-700" role="alert">{error}</p>}
            {cartItems.length === 0 && (
                <p className="py-8 text-center">Your cart is empty.</p>
            )}
            {cartItems.map((ci, i) => {
                return (
                    <div
                        className="cart-item mb-3 bg-green-300 rounded p-2 flex justify-between items-center"
                        key={ci.product.id}
                    >
                        <img
                            className="cart-item-image h-[10vmax]"
                            src={ci.product.image}
                            alt=""
                        />
                        <h1>{ci.product.title}</h1>
                        <h2>
                            Rs. {rupeeFormatter.format(Number(ci.product.price))}
                        </h2>
                        <div className="flex justify-center align-top gap-0.5 ml-2">
                            <span>
                            <button
                                onClick={() => IncreaseQuantity(i)}
                                className="text-2xl"
                                disabled={isSaving}
                                aria-label={`Increase ${ci.product.title} quantity`}
                            >
                                +
                            </button>
                            <span className="mx-3">{ci.quantity}</span>
                            <button
                                onClick={() => DecreaseQuantity(i)}
                                className="text-2xl"
                                disabled={isSaving}
                                aria-label={`Decrease ${ci.product.title} quantity`}
                            >
                                -
                            </button>
                            </span>
                        </div>
                    </div>
                );
            })}
            {cartItems.length > 0 && (
                <section className="cart-summary mt-8 rounded-xl border border-stone-200 bg-white p-5 text-stone-900 shadow-sm">
                    <h2 className="mb-3 text-lg font-semibold">Order summary</h2>
                    <ul className="mb-5 space-y-2">
                        {cartItems.map((item) => {
                            const itemTotal =
                                Number(item.product.price) *
                                Number(item.quantity);

                            return (
                                <li
                                    className="flex flex-wrap justify-between gap-2 border-b border-stone-100 pb-2"
                                    key={item.product.id}
                                >
                                    <span className="min-w-0 wrap-break-word">
                                        {item.product.title} × {item.quantity}
                                    </span>
                                    <span className="font-medium">
                                        Rs. {rupeeFormatter.format(itemTotal)}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-4">
                        <div>
                            <h3 className="text-lg font-medium">Total cost</h3>
                            <p className="text-2xl font-bold" aria-label="Cart total">
                                Rs. {rupeeFormatter.format(totalCost)}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() =>
                                setCheckoutMessage(
                                    "Checkout is not available yet. Your cart has not been changed.",
                                )
                            }
                            className="rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800"
                        >
                            Buy Now
                        </button>
                    </div>
                    {checkoutMessage && (
                        <p className="w-full text-sm text-stone-600" role="status">
                            {checkoutMessage}
                        </p>
                    )}
                </section>
            )}
        </div>
    );
};

export default Cart;
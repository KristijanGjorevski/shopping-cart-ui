import { FaShoppingCart, FaMinus, FaPlus, FaTrash } from "react-icons/fa";
import { useCart } from '../context/CartContext'
import { useState, useEffect, useRef } from "react";

const Header = () => {
    const [isCartOpen, setisCartOpen] = useState(false);
    const { cart, removeFromCart, reduceQty, cleanCart } = useCart();
    const cartRef = useRef(null);

    // Close the cart on outside click or Escape
    useEffect(() => {
        if (!isCartOpen) return;

        const handleClickOutside = (e) => {
            if (cartRef.current && !cartRef.current.contains(e.target)) {
                setisCartOpen(false);
            }
        };
        const handleEscape = (e) => {
            if (e.key === 'Escape') setisCartOpen(false);
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isCartOpen]);

    const itemCount = cart.reduce((accumulator, item) => accumulator + item.qty, 0);
    const totalPrice = cart.reduce((accumulator, item) => accumulator + (item.price * item.qty), 0).toFixed(2);

    const handleRemove = (id) => {
        removeFromCart(id);
    }

    const handleQty = (id, qty) => {
        reduceQty(id, qty)
    }

    return (
        <header className="sticky top-0 z-50 border-b border-emerald-950/10 bg-white/50 px-4 py-4 shadow-sm backdrop-blur-md sm:px-6">
            <div className="mx-auto flex max-w-7xl items-center justify-between">

                <a href="/" className="flex items-center gap-2.5 text-2xl font-extrabold tracking-tight text-emerald-950">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-lg text-emerald-800">S</span>
                    ShopMate
                </a>

                <div className="relative" ref={cartRef}>
                    <button
                        type="button"
                        aria-label="Toggle cart"
                        aria-expanded={isCartOpen}
                        className="relative flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-100"
                        onClick={() => setisCartOpen(!isCartOpen)}
                    >
                        <FaShoppingCart className="text-base text-emerald-800" />
                        <span className="hidden sm:inline">Your bag</span>
                        {
                            itemCount > 0 && (
                                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-xs font-bold text-white">
                                    {itemCount}
                                </span>
                            )
                        }
                    </button>
                {isCartOpen && (
                    <div className="absolute right-0 mt-3 w-96 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-emerald-950/10 bg-white shadow-2xl shadow-emerald-950/15">

                        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                            <h2 className="text-lg font-bold text-slate-900">Your bag</h2>
                            <span className="text-sm text-slate-500">
                                {itemCount} {itemCount === 1 ? 'item' : 'items'}
                            </span>
                        </div>

                        {cart.length == 0 ? (
                            <div className="flex flex-col items-center gap-2 px-5 py-10 text-slate-500">
                                <FaShoppingCart className="text-4xl text-emerald-200" />
                                <p>Your cart is empty</p>
                            </div>
                        ) : (
                            <>
                                <ul className="max-h-80 divide-y divide-slate-100 overflow-y-auto px-5">
                                    {cart.map(item => (
                                        <li key={item.id} className="flex items-center gap-3 py-4">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="h-16 w-16 flex-shrink-0 rounded-xl border border-emerald-950/5 bg-[#f7f8f3] object-cover"
                                            />

                                            <div className="min-w-0 flex-1">
                                                <h3 className="truncate text-sm font-semibold text-slate-900">{item.name}</h3>
                                                <p className="mb-2 text-xs text-slate-500">${item.price.toFixed(2)} each</p>

                                                <div className="inline-flex items-center rounded-lg border border-slate-200">
                                                    <button
                                                        type="button"
                                                        aria-label={`Decrease quantity of ${item.name}`}
                                                        className="flex h-7 w-7 items-center justify-center rounded-l-lg text-slate-600 hover:bg-emerald-50"
                                                        onClick={() => { handleQty(item.id, -1) }}
                                                    >
                                                        <FaMinus className="text-[10px]" />
                                                    </button>
                                                    <span className="w-8 text-center text-sm font-medium text-slate-900">{item.qty}</span>
                                                    <button
                                                        type="button"
                                                        aria-label={`Increase quantity of ${item.name}`}
                                                        className="flex h-7 w-7 items-center justify-center rounded-r-lg text-slate-600 hover:bg-emerald-50"
                                                        onClick={() => { handleQty(item.id, +1) }}
                                                    >
                                                        <FaPlus className="text-[10px]" />
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="flex flex-col items-end justify-between self-stretch">
                                                <button
                                                    type="button"
                                                    aria-label={`Remove ${item.name}`}
                                                    className="p-1 text-slate-400 transition-colors hover:text-rose-500"
                                                    onClick={() => { handleRemove(item.id) }}
                                                >
                                                    <FaTrash className="text-sm" />
                                                </button>
                                                <p className="text-sm font-bold text-slate-900">${(item.price * item.qty).toFixed(2)}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>

                                <div className="border-t border-slate-100 bg-[#f7f8f3] px-5 py-4">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-slate-600">Total</span>
                                        <span className="text-xl font-bold text-emerald-950">${totalPrice}</span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={cleanCart}
                                        className="w-full rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                                    >
                                        Clear cart
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                )}

                </div>
            </div>

        </header>
    )
}

export default Header
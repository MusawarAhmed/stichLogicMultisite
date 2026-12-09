'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Truck, CheckCircle2 } from 'lucide-react';
import { dbGetCart, dbUpdateCartQty, dbRemoveFromCart, dbClearCart, dbCreateOrder, CartItem } from '@/lib/db';
import { notify } from './UIFeedback';

export default function CartDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [orderComplete, setOrderComplete] = useState<any | null>(null);

  const reloadCart = useCallback(async () => {
    const items = await dbGetCart();
    setCart(items);
  }, []);

  useEffect(() => {
    reloadCart();

    const handleCartUpdate = (e: any) => {
      if (e.detail) {
        setCart(e.detail);
      } else {
        reloadCart();
      }
    };

    const handleOpenCart = () => setIsOpen(true);

    window.addEventListener('stitch_cart_updated', handleCartUpdate);
    window.addEventListener('stitch_open_cart', handleOpenCart);

    return () => {
      window.removeEventListener('stitch_cart_updated', handleCartUpdate);
      window.removeEventListener('stitch_open_cart', handleOpenCart);
    };
  }, [reloadCart]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const freeShippingThreshold = 500;
  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleUpdateQty = async (productId: string, newQty: number) => {
    const updated = await dbUpdateCartQty(productId, newQty);
    setCart(updated);
  };

  const handleRemove = async (productId: string) => {
    const updated = await dbRemoveFromCart(productId);
    setCart(updated);
    notify('Item removed from cart', 'info');
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail) {
      notify('Please provide name and email', 'error');
      return;
    }

    const newOrder = await dbCreateOrder({
      customer: customerName,
      email: customerEmail,
      total: subtotal,
      items: totalItems,
      cartItems: cart,
    });

    setOrderComplete(newOrder);
    setIsCheckingOut(false);
    setCart([]);
    notify(`Order #${newOrder.id} confirmed! Thank you!`, 'success');
  };

  return (
    <>
      {/* GLOBAL CART TOGGLE TRIGGER (HEADER / FLOATING) */}
      <button
        onClick={() => setIsOpen(true)}
        className="relative p-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 transition-colors cursor-pointer group"
        aria-label="Open Cart"
      >
        <ShoppingBag className="w-5 h-5 text-zinc-700 dark:text-zinc-300 group-hover:text-[#263EF6] transition-colors" />
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#263EF6] text-white text-[11px] font-bold flex items-center justify-center shadow-md animate-in zoom-in">
            {totalItems}
          </span>
        )}
      </button>

      {/* DRAWER OVERLAY */}
      {isOpen && typeof document !== "undefined" && createPortal(
        <div className="fixed inset-0 z-[99990] flex justify-end">
          {/* Backdrop */}
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in"
          />

          {/* Drawer Content */}
          <div className="relative w-full max-w-md bg-white dark:bg-[#141414] text-zinc-900 dark:text-zinc-100 h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300 border-l border-zinc-200 dark:border-zinc-800">
            {/* Header */}
            <div className="p-5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#263EF6]/15 flex items-center justify-center text-[#263EF6]">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-base">Your Cart</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 ">
                    {totalItems} {totalItems === 1 ? 'item' : 'items'} selected
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free shipping bar */}
            <div className="px-5 py-3 bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800 text-xs">
              <div className="flex items-center justify-between  mb-1.5 text-[11px]">
                <span className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300">
                  <Truck className="w-3.5 h-3.5 text-[#263EF6]" />
                  {subtotal >= freeShippingThreshold ? (
                    <span className="text-emerald-500 font-bold">Free Express Shipping Unlocked!</span>
                  ) : (
                    <span>Add ${(freeShippingThreshold - subtotal).toFixed(2)} more for Free Shipping</span>
                  )}
                </span>
                <span className="font-bold text-[#263EF6]">{Math.round(progressToFreeShipping)}%</span>
              </div>
              <div className="h-1.5 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#263EF6] to-emerald-400 transition-all duration-300"
                  style={{ width: `${progressToFreeShipping}%` }}
                />
              </div>
            </div>

            {/* ORDER CONFIRMATION VIEW */}
            {orderComplete ? (
              <div className="p-8 flex-1 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-zinc-900 dark:text-white">Order Confirmed!</h4>
                <p className="text-xs  text-[#263EF6] mt-1 font-semibold">Order #{orderComplete.id}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-3 max-w-xs leading-relaxed">
                  Thank you, <span className="font-semibold text-zinc-900 dark:text-white">{orderComplete.customer}</span>! We&apos;ve dispatched your hardware telemetry order and sent tracking details to <span className="font-semibold">{orderComplete.email}</span>.
                </p>
                <button
                  onClick={() => {
                    setOrderComplete(null);
                    setIsOpen(false);
                  }}
                  className="mt-6 px-6 py-2.5 rounded-xl bg-[#263EF6] hover:bg-[#1e33d6] text-white font-semibold text-xs shadow-md shadow-[#263EF6]/20 transition-all active:scale-95"
                >
                  Continue Shopping
                </button>
              </div>
            ) : isCheckingOut ? (
              /* CHECKOUT FORM VIEW */
              <div className="flex-1 p-6 overflow-y-auto space-y-5">
                <button
                  type="button"
                  onClick={() => setIsCheckingOut(false)}
                  className="text-xs  text-zinc-500 hover:text-zinc-800 dark:hover:text-white flex items-center gap-1"
                >
                  &larr; Back to Cart Items
                </button>

                <div>
                  <h4 className="text-lg font-bold">Instant Express Checkout</h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    Order total: <span className=" font-bold text-emerald-500">${subtotal.toFixed(2)}</span>
                  </p>
                </div>

                <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs  text-zinc-500 dark:text-zinc-400 mb-1">FULL NAME</label>
                    <input
                      required
                      type="text"
                      value={customerName}
                      onChange={e => setCustomerName(e.target.value)}
                      placeholder="e.g. Alex Jensen"
                      className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-[#263EF6]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs  text-zinc-500 dark:text-zinc-400 mb-1">EMAIL ADDRESS</label>
                    <input
                      required
                      type="email"
                      value={customerEmail}
                      onChange={e => setCustomerEmail(e.target.value)}
                      placeholder="alex@stitchlogic.io"
                      className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-[#263EF6]"
                    />
                  </div>

                  <div className="p-3.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs space-y-1.5">
                    <div className="flex justify-between text-zinc-500">
                      <span>Items ({totalItems})</span>
                      <span className="">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-zinc-500">
                      <span>Express Shipping</span>
                      <span className="">{subtotal >= freeShippingThreshold ? 'FREE' : '$19.00'}</span>
                    </div>
                    <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 flex justify-between font-bold text-sm">
                      <span>Total Due</span>
                      <span className=" text-[#263EF6]">
                        ${(subtotal + (subtotal >= freeShippingThreshold ? 0 : 19)).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#263EF6] hover:bg-[#1e33d6] text-white font-bold text-xs tracking-wide uppercase transition-all shadow-lg shadow-[#263EF6]/20 active:scale-95 cursor-pointer"
                  >
                    Authorize &amp; Place Order
                  </button>
                </form>
              </div>
            ) : (
              /* CART ITEMS LIST */
              <>
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center p-6 text-zinc-400">
                      <div className="w-16 h-16 rounded-2xl bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-zinc-400 mb-3">
                        <ShoppingBag className="w-8 h-8" />
                      </div>
                      <p className="font-semibold text-zinc-800 dark:text-zinc-200">Your cart is empty</p>
                      <p className="text-xs mt-1">Discover high-performance processors, neural gear &amp; cybernetics.</p>
                      <Link
                        href="/shop"
                        onClick={() => setIsOpen(false)}
                        className="mt-4 px-4 py-2 rounded-lg bg-[#263EF6] text-white font-semibold text-xs hover:bg-[#1e33d6] transition-colors"
                      >
                        Explore Shop Catalog
                      </Link>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3.5 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 group"
                      >
                        {/* Thumbnail */}
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-zinc-200 dark:bg-zinc-800 shrink-0 border border-zinc-200 dark:border-zinc-700">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-semibold text-zinc-900 dark:text-white truncate">
                            {item.name}
                          </h4>
                          <span className="text-[10px]  text-zinc-400 uppercase">
                            {item.category}
                          </span>
                          <div className="text-xs  font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                            ${item.price.toFixed(2)}
                          </div>
                        </div>

                        {/* Quantity Stepper */}
                        <div className="flex flex-col items-end gap-2">
                          <button
                            onClick={() => handleRemove(item.productId)}
                            className="text-zinc-400 hover:text-rose-500 transition-colors p-1"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                          <div className="flex items-center border border-zinc-300 dark:border-zinc-700 rounded-lg overflow-hidden bg-white dark:bg-zinc-950">
                            <button
                              onClick={() => handleUpdateQty(item.productId, item.quantity - 1)}
                              className="px-2 py-0.5 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 py-0.5 text-xs  font-bold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => handleUpdateQty(item.productId, item.quantity + 1)}
                              className="px-2 py-0.5 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Footer Subtotal & Action */}
                {cart.length > 0 && (
                  <div className="p-5 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 space-y-3">
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-zinc-500">
                        <span>Subtotal</span>
                        <span className=" font-bold text-zinc-900 dark:text-white">${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-xs text-zinc-500">
                        <span>Shipping</span>
                        <span className="">{subtotal >= freeShippingThreshold ? 'FREE' : '$19.00'}</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 flex justify-between items-center">
                      <span className="font-bold text-sm">Estimated Total</span>
                      <span className="text-lg  font-extrabold text-[#263EF6]">
                        ${(subtotal + (subtotal >= freeShippingThreshold ? 0 : 19)).toFixed(2)}
                      </span>
                    </div>

                    <button
                      onClick={() => setIsCheckingOut(true)}
                      className="w-full py-3 rounded-xl bg-[#263EF6] hover:bg-[#1e33d6] text-white font-bold text-xs tracking-wide uppercase transition-all shadow-lg shadow-[#263EF6]/20 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      Proceed to Checkout
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-400  pt-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                      <span>256-Bit Encrypted Secure Checkout</span>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      , document.body)}
    </>
  );
}

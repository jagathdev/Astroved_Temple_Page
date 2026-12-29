import { AnimatePresence, motion } from 'framer-motion';
import {
  ExternalLink,
  Minus,
  Plus,
  RefreshCw,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import {
  ASTROVED_SHOPPING_CART_URL,
  buildAstroVedAddToCartUrl,
  isSafeAstroVedUrl,
} from '../../services/cartService';
import { formatPrice } from '../../utils/currency';
import { Button } from '../common/Button';
import { SacredImage } from '../common/SacredImage';

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    syncRemoteCart,
    remoteCart,
    subtotal,
    primaryCurrencyCode,
    primaryCurrencySymbol,
    totalCount,
  } = useCart();

  const checkoutUrl = isSafeAstroVedUrl(remoteCart.remoteCartUrl)
    ? remoteCart.remoteCartUrl
    : ASTROVED_SHOPPING_CART_URL;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="absolute inset-0 bg-[#0D4A58]/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex w-full max-w-md flex-col bg-[#FFF8EA] dark:bg-[#135B6B] border-l-2 border-[#D4A246] dark:border-[#E5B95E]/40 shadow-2xl"
            aria-label="Sacred ritual cart"
          >
            <div className="flex items-center justify-between px-6 h-[68px] border-b border-[#E6DDD0] dark:border-[#E5B95E]/25">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#7E0D1B] dark:text-[#F5D88A]" />
                <h2 className="font-display text-2xl font-semibold text-[#7E0D1B] dark:text-[#FFF6E5]">
                  Your Cart ({totalCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#5B141A] dark:text-[#FFF6E5] hover:bg-[#7E0D1B]/10 dark:hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Live AstroVed cart sync bar */}
            <div className="px-6 py-3 border-b border-[#E6CB90]/80 dark:border-[#E5B95E]/20 bg-[#FBF0D9] dark:bg-[#196B7D] flex items-center justify-between gap-3">
              <div className="min-w-0 text-xs">
                <p className="font-semibold text-[#5E1119] dark:text-[#F5D88A] truncate">
                  {remoteCart.isSyncing
                    ? 'Syncing with AstroVed Cart…'
                    : remoteCart.remoteSyncedCount > 0
                      ? `AstroVed Cart synced (${remoteCart.remoteSyncedCount} item${remoteCart.remoteSyncedCount === 1 ? '' : 's'})`
                      : 'AstroVed Cart connected'}
                </p>
                {remoteCart.error ? (
                  <p className="text-[11px] text-[#7E0D1B] dark:text-[#F5C5B8] truncate">
                    {remoteCart.error}
                  </p>
                ) : (
                  <p className="text-[11px] text-[#6B4A35] dark:text-[#D4EEF3] truncate">
                    {remoteCart.remoteTotalText
                      ? `Live AstroVed total: ${remoteCart.remoteTotalText}`
                      : 'Direct checkout available on astroved.com'}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => void syncRemoteCart()}
                disabled={remoteCart.isSyncing}
                aria-label="Refresh AstroVed cart"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4A246] bg-white/80 dark:bg-[#217C90] text-[#7E0D1B] dark:text-[#F5D88A] hover:bg-white dark:hover:bg-[#5B4594] disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${remoteCart.isSyncing ? 'animate-spin' : ''}`}
                />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="h-14 w-14 rounded-full bg-[#F5E4C3] dark:bg-[#1E7386] flex items-center justify-center text-[#7E0D1B] dark:text-[#F5D88A] mb-4">
                    <ShoppingBag className="h-6 w-6" strokeWidth={1.6} />
                  </div>
                  <p className="font-display text-xl font-semibold text-[#7E0D1B] dark:text-[#FFF6E5]">
                    Your ritual cart is empty
                  </p>
                  <p className="mt-2 text-sm text-[#5E4234] dark:text-[#DCF2F6] max-w-xs">
                    Explore sacred temples and select Abhishekam, Homa, or Pooja packages to begin.
                  </p>
                  <Button variant="outline" size="sm" className="mt-6" onClick={closeCart}>
                    Continue Browsing
                  </Button>
                </div>
              ) : (
                <ul className="divide-y divide-[#E6CB90] dark:divide-[#E5B95E]/20">
                  {items.map((item) => {
                    const addOnAstroVedUrl = buildAstroVedAddToCartUrl(
                      item.productId,
                      item.productName
                    );
                    return (
                      <li key={item.cartKey} className="flex gap-4 py-4">
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-[#D4A246]">
                          <SacredImage
                            src={item.imageUrl}
                            alt={item.productName}
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-semibold text-[#5E1119] dark:text-[#FFF6E5] leading-snug">
                              {item.productName}
                            </h3>
                            <button
                              type="button"
                              onClick={() => removeItem(item.cartKey)}
                              aria-label={`Remove ${item.productName}`}
                              className="p-1 text-[#7A6F85] hover:text-rose-600 dark:text-[#CAE9EF] dark:hover:text-rose-300 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <p className="mt-1 text-xs text-[#5E4234] dark:text-[#DCF2F6]">
                            {item.variationName}
                            {item.subVariationName ? ` · ${item.subVariationName}` : ''}
                          </p>

                          {item.sankalpaNote && (
                            <p className="mt-1 text-xs text-[#7E0D1B] dark:text-[#F5D88A] truncate">
                              Sankalpa: {item.sankalpaNote}
                            </p>
                          )}

                          <div className="mt-3 flex items-center justify-between gap-3">
                            <div className="inline-flex items-center rounded-md border border-[#DEC07D] dark:border-[#E5B95E]/35">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.cartKey, item.quantity - 1)}
                                aria-label="Decrease quantity"
                                className="h-8 w-8 inline-flex items-center justify-center text-[#5E1119] dark:text-[#FFF6E5] hover:bg-[#7E0D1B]/10 dark:hover:bg-white/10 cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold tabular-nums text-[#5E1119] dark:text-[#FFF6E5]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.cartKey, item.quantity + 1)}
                                aria-label="Increase quantity"
                                className="h-8 w-8 inline-flex items-center justify-center text-[#5E1119] dark:text-[#FFF6E5] hover:bg-[#7E0D1B]/10 dark:hover:bg-white/10 cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <p className="text-sm font-semibold tabular-nums text-[#7E0D1B] dark:text-[#F5D88A]">
                              {formatPrice(
                                item.unitPrice * item.quantity,
                                item.currencySymbol,
                                item.currencyCode
                              )}
                            </p>
                          </div>

                          <a
                            href={addOnAstroVedUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#7E0D1B] dark:text-[#F5D88A] hover:underline"
                          >
                            Add #{item.productId} on AstroVed
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#E6CB90] dark:border-[#E5B95E]/25 p-6 space-y-4 bg-[#FFFDF7] dark:bg-[#196B7D]">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#5E4234] dark:text-[#DCF2F6]">Subtotal</span>
                  <span className="font-semibold text-lg tabular-nums text-[#7E0D1B] dark:text-[#F5D88A]">
                    {formatPrice(subtotal, primaryCurrencySymbol, primaryCurrencyCode)}
                  </span>
                </div>
                <p className="text-xs text-[#6B4A35] dark:text-[#CAE9EF]">
                  Items are automatically sent to your AstroVed cart. Open AstroVed to complete sign-in and payment.
                </p>
                <div className="flex flex-col gap-2">
                  <a
                    href={checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full crimson-cta-gradient px-6 text-sm font-semibold text-white transition-transform hover:scale-[1.01]"
                  >
                    View Cart &amp; Checkout on AstroVed
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="py-2 text-xs text-[#6B4A35] hover:text-[#7E0D1B] dark:text-[#CAE9EF] dark:hover:text-[#F5D88A] cursor-pointer"
                  >
                    Clear cart
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

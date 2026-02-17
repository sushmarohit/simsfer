import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Smartphone, Mail, Zap, QrCode, CheckCircle } from 'lucide-react';
import { useeSIMStore } from '../../store/esimStore';
import { useThemeStore } from '../../store/themeStore';
import { COUNTRIES, PAYMENT_METHODS } from '../../data/esim';
import { Button, Card, Input } from '../atoms';

const schema = z.object({
  email: z.string().min(1, 'Email required').email('Valid email for QR delivery'),
});

type FormData = z.infer<typeof schema>;

const iconMap = { card: CreditCard, paypal: CreditCard, apple: Smartphone };

export function EsimCheckoutPanel() {
  const {
    selectedPlan,
    selectedCountry,
    orderSummary,
    email,
    paymentMethodId,
    setEmail,
    setPaymentMethodId,
    setSelectedPlan,
    setSelectedCountry,
  } = useeSIMStore();

  const [orderComplete, setOrderComplete] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const theme = useThemeStore((s) => s.theme);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { email },
    values: { email },
  });

  const country = selectedCountry ?? (selectedPlan ? COUNTRIES.find((c) => c.id === selectedPlan.countryId) : null);

  const onBuyEsim = handleSubmit(async () => {
    if (!selectedPlan) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsSubmitting(false);
    setOrderComplete(true);
  });

  return (
    <Card variant="flat" padding="lg" className="space-y-6 border-slate-200 bg-white/80 dark:border-slate-700 dark:bg-slate-800/40 backdrop-blur">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Checkout</h2>

      {selectedPlan ? (
        <>
          <AnimatePresence mode="wait">
            {orderComplete ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="rounded-xl border border-cyan-500/50 dark:border-cyan-500/50 bg-cyan-50 dark:bg-cyan-500/10 p-6 text-center"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 25, delay: 0.1 }}
                  className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-cyan-500/30 dark:bg-cyan-500/30"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    <CheckCircle className="h-8 w-8 text-cyan-500 dark:text-cyan-400" aria-hidden />
                  </motion.div>
                </motion.div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">Order confirmed!</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  Your eSIM QR code has been sent to <strong className="text-cyan-600 dark:text-cyan-300">{email || 'your email'}</strong>. Check your inbox to activate.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  className="mt-6 border-cyan-500 text-cyan-600 dark:text-cyan-300 hover:bg-cyan-50 dark:hover:bg-cyan-500/20"
                  onClick={() => {
                    setOrderComplete(false);
                    setSelectedPlan(null);
                    setSelectedCountry(null);
                  }}
                >
                  Buy another eSIM
                </Button>
              </motion.div>
            ) : (
              <>
          <div className="rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/80 p-4">
            <p className="text-sm text-slate-500 dark:text-slate-400">Selected plan</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-900 dark:text-white">
                {country?.flag} {country?.name} · {selectedPlan.dataAmount} · {selectedPlan.validityDays} days
              </span>
              <span className="text-lg font-bold text-cyan-600 dark:text-cyan-400">${selectedPlan.price.toFixed(2)}</span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50/80 dark:bg-slate-800/60 p-4">
            <p className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
              <Smartphone className="h-4 w-4 text-cyan-500 dark:text-cyan-400" aria-hidden />
              Device compatibility
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Works with eSIM-compatible iPhones (XR and later), Pixel 3+, Samsung Galaxy S20+, and most recent dual-SIM Android devices.
            </p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); onBuyEsim(e); }} className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
              <Mail className="h-4 w-4" aria-hidden />
              Email for QR delivery
            </label>
            <Input
              variant={theme === 'dark' ? 'dark' : 'light'}
              type="email"
              placeholder="you@example.com"
              error={errors.email?.message}
              {...register('email', { onChange: (e) => setEmail(e.target.value) })}
            />
          </form>

          <div>
            <p className="mb-2 text-sm font-medium text-slate-500 dark:text-slate-400">Payment method</p>
            <div className="space-y-2">
              {PAYMENT_METHODS.map((method) => {
                const Icon = iconMap[method.type] ?? CreditCard;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethodId(method.id)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-800 ${
                      paymentMethodId === method.id
                        ? 'border-cyan-500 bg-cyan-50 text-cyan-800 dark:bg-cyan-500/20 dark:text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-500'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{method.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {orderSummary && (
            <div className="rounded-xl bg-slate-100 dark:bg-slate-800/80 p-4 space-y-2">
              <div className="flex justify-between py-2 text-sm text-slate-600 dark:text-slate-300">
                <span>Plan price</span>
                <span className="tabular-nums">${orderSummary.planPrice.toFixed(2)}</span>
              </div>
              {orderSummary.taxPercent > 0 && (
                <div className="flex justify-between py-2 text-sm text-slate-500">
                  <span>Tax</span>
                  <span className="tabular-nums">${orderSummary.taxAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between py-2 text-sm">
                <span className="text-slate-600 dark:text-slate-300">Total</span>
                <span className="tabular-nums font-bold text-cyan-600 dark:text-cyan-400">${orderSummary.totalPayable.toFixed(2)}</span>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 rounded-lg bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/30 px-3 py-2 text-sm text-cyan-800 dark:text-cyan-200">
            <Zap className="h-4 w-4 shrink-0" aria-hidden />
            <span>Instant activation — QR code delivered to your email within minutes</span>
          </div>

          <Button
            type="button"
            variant="primary"
            size="lg"
            fullWidth
            magnetic
            disabled={isSubmitting}
            loading={isSubmitting}
            className="bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold disabled:opacity-70"
            onClick={onBuyEsim}
          >
            {isSubmitting ? 'Processing…' : 'Buy eSIM'}
          </Button>
              </>
            )}
          </AnimatePresence>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="rounded-xl border border-slate-200 dark:border-slate-600 border-dashed bg-slate-50 dark:bg-slate-800/40 p-8 text-center"
        >
          <motion.div
            animate={{
              rotate: [0, 5, -5, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <QrCode className="mx-auto h-12 w-12 text-slate-400 dark:text-slate-500" aria-hidden />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-slate-600 dark:text-slate-400"
          >
            Select a plan from the left to continue
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-1 text-sm text-slate-500"
          >
            Choose country and data plan to see price and checkout
          </motion.p>
        </motion.div>
      )}
    </Card>
  );
}

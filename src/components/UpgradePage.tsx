import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Crown,
  Check,
  Zap,
  Sparkles,
  Shield,
  BarChart3,
  Users,
  Clock,
  Palette,
  Headphones,
  Database,
  Globe,
  Lock,
  ArrowRight,
  Star,
  Gift,
  CheckSquare,
  LucideIcon,
  Layers,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function UpgradePage() {
  const { user, upgradeToPro } = useAuth();
  const [showSuccess, setShowSuccess] = useState(false);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const isPro = user?.plan === "professional";

  const handleUpgrade = () => {
    upgradeToPro();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  // Features you already have (FREE)
  const freeFeatures = [
    { icon: CheckSquare, text: "Unlimited tasks & projects" },
    { icon: BarChart3, text: "Basic analytics dashboard" },
    { icon: Users, text: "Up to 5 team members" },
    { icon: Clock, text: "Time tracking" },
    { icon: Palette, text: "Dark & light themes" },
    { icon: Globe, text: "Web access" },
  ];

  // NEW features you GAIN on top (Professional)
  const proFeatures = [
    {
      icon: Layers,
      text: "Unlimited team members",
      highlight: true,
      description: "Scale your team without limits",
    },
    {
      icon: Sparkles,
      text: "AI-powered task suggestions",
      highlight: true,
      description: "Smart prioritization & auto-assignments",
    },
    {
      icon: BarChart3,
      text: "Advanced analytics & reports",
      highlight: true,
      description: "Custom dashboards, export to PDF/CSV",
    },
    {
      icon: Shield,
      text: "Priority security & 2FA",
      highlight: true,
      description: "Enterprise-grade security features",
    },
    {
      icon: Headphones,
      text: "24/7 priority support",
      highlight: true,
      description: "Dedicated account manager",
    },
    {
      icon: Database,
      text: "Unlimited file storage",
      highlight: true,
      description: "100GB+ cloud storage included",
    },
    {
      icon: Zap,
      text: "Custom automations",
      highlight: true,
      description: "Build workflows with no-code tools",
    },
    {
      icon: Lock,
      text: "API access & integrations",
      highlight: true,
      description: "Connect with 100+ third-party apps",
    },
  ];

  const price = billingCycle === "monthly" ? "$12" : "$9";
  const period = billingCycle === "monthly" ? "/month" : "/month, billed yearly";
  const savings = billingCycle === "yearly" ? "Save 25%" : null;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Success Toast */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -50, x: "-50%" }}
            className="fixed top-6 left-1/2 z-50 bg-gradient-to-r from-emerald-500 to-green-500 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3"
          >
            <Crown className="w-5 h-5" />
            <span className="font-medium">Welcome to FlowBoard Professional!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <motion.div
          className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 dark:from-indigo-500/20 dark:to-purple-500/20 px-4 py-2 rounded-full mb-4"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          <Crown className="w-4 h-4 text-indigo-500" />
          <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
            {isPro ? "You're a Pro member!" : "Upgrade to Professional"}
          </span>
        </motion.div>
        <h1 className="text-3xl font-bold mb-3">
          {isPro ? "Enjoy your Professional benefits" : "Keep everything. Gain more."}
        </h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
          {isPro
            ? "You have access to all features. Thank you for being a Professional member!"
            : "Upgrade to Professional and keep everything you already have — plus unlock powerful new features on top."}
        </p>
      </motion.div>

      {/* Billing Toggle */}
      {!isPro && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center justify-center gap-4"
        >
          <span className={`text-sm font-medium ${billingCycle === "monthly" ? "text-indigo-500" : "text-gray-400"}`}>
            Monthly
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
            className={`relative w-14 h-7 rounded-full transition-colors ${
              billingCycle === "yearly" ? "bg-indigo-500" : "bg-gray-300 dark:bg-gray-600"
            }`}
          >
            <motion.div
              className="absolute top-0.5 w-6 h-6 bg-white rounded-full shadow-md"
              animate={{ left: billingCycle === "yearly" ? "calc(100% - 1.625rem)" : "0.125rem" }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
          <span className={`text-sm font-medium ${billingCycle === "yearly" ? "text-indigo-500" : "text-gray-400"}`}>
            Yearly
          </span>
          {savings && (
            <span className="bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold px-2 py-1 rounded-full">
              {savings}
            </span>
          )}
        </motion.div>
      )}

      {/* Features Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* What you keep (Free) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
              <Zap className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </div>
            <div>
              <h3 className="font-semibold">What you already have</h3>
              <p className="text-xs text-gray-400">Free plan — always included</p>
            </div>
          </div>
          <div className="space-y-3">
            {freeFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className="flex items-center gap-3 p-2 rounded-lg"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-300">{feature.text}</span>
                </motion.div>
              );
            })}
          </div>
          <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-700">
            <p className="text-xs text-gray-400 flex items-center gap-1">
              <Gift className="w-3 h-3" />
              These features are never removed when you upgrade
            </p>
          </div>
        </motion.div>

        {/* What you gain (Pro) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className={`bg-white dark:bg-gray-800 rounded-2xl p-6 border-2 ${
            isPro
              ? "border-yellow-400 dark:border-yellow-500"
              : "border-indigo-200 dark:border-indigo-500/50"
          } relative overflow-hidden`}
        >
          {isPro && (
            <div className="absolute top-0 right-0 bg-gradient-to-l from-yellow-400 to-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
              ACTIVE
            </div>
          )}
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Crown className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold">What you gain on top</h3>
              <p className="text-xs text-gray-400">Professional — new features added</p>
            </div>
          </div>
          <div className="space-y-3">
            {proFeatures.map((feature, index) => {
              const Icon = feature.icon as LucideIcon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="flex items-start gap-3 p-2 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-500/5 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      {feature.text}
                    </span>
                    <p className="text-xs text-gray-400">{feature.description}</p>
                  </div>
                  {isPro && (
                    <Check className="w-4 h-4 text-emerald-500 ml-auto shrink-0 mt-1" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Pricing & CTA */}
      {!isPro && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-8 text-white text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
          <div className="relative z-10">
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-sm opacity-80 mb-4">Trusted by 50,000+ professionals</p>
            <div className="flex items-baseline justify-center gap-1 mb-2">
              <span className="text-5xl font-bold">{price}</span>
              <span className="text-lg opacity-80">{period}</span>
            </div>
            <p className="text-sm opacity-70 mb-6">14-day free trial · Cancel anytime</p>
            <button
              onClick={handleUpgrade}
              className="px-8 py-4 bg-white text-indigo-600 rounded-xl font-bold text-sm hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-2 mx-auto"
            >
              <Crown className="w-5 h-5" />
              Upgrade to Professional
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="flex items-center justify-center gap-6 mt-6 text-xs opacity-70">
              <span className="flex items-center gap-1">
                <Shield className="w-3 h-3" /> Secure payment
              </span>
              <span className="flex items-center gap-1">
                <Check className="w-3 h-3" /> Cancel anytime
              </span>
              <span className="flex items-center gap-1">
                <Gift className="w-3 h-3" /> 14-day free trial
              </span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Already Pro message */}
      {isPro && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-yellow-400 to-amber-500 rounded-2xl p-8 text-center"
        >
          <Crown className="w-12 h-12 text-white mx-auto mb-3" />
          <h3 className="text-xl font-bold text-white mb-2">You're a Professional!</h3>
          <p className="text-white/80 text-sm">
            You have access to all features. Thank you for your support!
          </p>
        </motion.div>
      )}
    </div>
  );
}

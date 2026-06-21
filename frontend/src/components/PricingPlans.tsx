import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Check, Crown, HelpCircle, Shield, Sparkles, Star, TrendingUp, Zap } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

interface PricingPlanProps {
  onSelectPlan?: (planId: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
  isModal?: boolean;
}

export function PricingPlans({ onSelectPlan, isOpen, onClose, isModal = false }: PricingPlanProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      id: "explorer",
      name: "Explorer",
      badge: "Starter",
      icon: Star,
      description: "For early-stage learners testing the waters.",
      price: { monthly: 299, yearly: 2990 },
      features: [
        "Basic FAANG readiness score",
        "Limited DSA roadmap",
        "5 AI mock interviews / month",
        "Resume analysis (basic)",
        "Career gap overview (summary)",
        "Daily missions (limited)"
      ],
      restrictions: [
        "No company-specific prep",
        "No deep analytics",
        "No recruiter view",
        "Limited progress tracking"
      ],
      color: "from-blue-500 to-cyan-500",
      lightColor: "bg-blue-50 dark:bg-blue-900/10",
      buttonVariant: "outline" as const,
      popular: false,
    },
    {
      id: "achiever",
      name: "Achiever",
      badge: "Most Popular",
      icon: TrendingUp,
      description: "For serious placement preparation.",
      price: { monthly: 499, yearly: 4990 },
      features: [
        "Everything in Explorer +",
        "Full adaptive DSA trainer",
        "Unlimited mock interviews",
        "Company-specific prep mode",
        "Detailed gap analysis",
        "Skill growth tracking",
        "Project strength scoring",
        "GitHub analysis",
        "FAANG readiness breakdown",
        "Interview feedback reports",
      ],
      restrictions: [],
      color: "from-indigo-500 via-purple-500 to-pink-500",
      lightColor: "bg-purple-50 dark:bg-purple-900/10",
      buttonVariant: "default" as const,
      popular: true,
    },
    {
      id: "pro",
      name: "FAANG Pro",
      badge: "Premium",
      icon: Crown,
      description: "Elite tier — feels like a personal AI mentor.",
      price: { monthly: 999, yearly: 9990 },
      features: [
        "Everything in Achiever +",
        "Hiring probability predictor",
        "Thinking pattern analysis",
        "Recruiter view simulation",
        "Interview pressure simulation",
        "Offer readiness verification",
        "Career DNA profile",
        "Global ranking benchmark",
        "Priority AI mentor responses",
        "Advanced analytics dashboard"
      ],
      restrictions: [],
      color: "from-amber-400 via-orange-500 to-red-500",
      lightColor: "bg-orange-50 dark:bg-orange-900/10",
      buttonVariant: "default" as const,
      popular: false,
    }
  ];

  const content = (
    <div className="w-full max-w-7xl mx-auto px-4 py-12 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      </div>

      <div className="text-center space-y-4 mb-12 relative z-10">
        <Badge variant="outline" className="px-4 py-1.5 border-purple-500/30 text-purple-600 dark:text-purple-400 font-medium tracking-wide shadow-sm bg-white/50 dark:bg-gray-900/50 backdrop-blur">
          <Sparkles className="w-4 h-4 mr-2 inline-block text-purple-500" />
          Choose Your Journey
        </Badge>
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-gray-900 via-purple-800 to-gray-900 dark:from-white dark:via-purple-200 dark:to-white bg-clip-text text-transparent pb-2">
          Unlock Your FAANG Potential
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          From early learners to elite professionals—we have the perfect plan to accelerate your career growth.
        </p>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-foreground' : 'text-muted-foreground'}`}>Monthly</span>
          <button
            onClick={() => setBillingCycle(prev => prev === 'monthly' ? 'yearly' : 'monthly')}
            className="relative inline-flex h-7 w-14 items-center rounded-full bg-purple-100 dark:bg-purple-900/30 transition-colors focus:outline-none"
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-gradient-to-br from-purple-500 to-pink-500 transition-transform duration-300 ease-in-out shadow-sm ${billingCycle === 'yearly' ? 'translate-x-8' : 'translate-x-1'
                }`}
            />
          </button>
          <span className={`text-sm font-medium flex items-center gap-2 ${billingCycle === 'yearly' ? 'text-foreground' : 'text-muted-foreground'}`}>
            Yearly
            <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800 border-dashed hover:bg-green-200">
              Save 16%
            </Badge>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 items-stretch">
        {plans.map((plan) => {
          const Icon = plan.icon;
          return (
            <div
              key={plan.id}
              className={`relative rounded-3xl border transition-all duration-500 flex flex-col ${plan.popular
                  ? 'bg-gradient-to-b from-white to-purple-50/50 dark:from-gray-900 dark:to-purple-900/20 border-purple-500/50 shadow-2xl shadow-purple-500/10 scale-100 md:scale-105 z-10'
                  : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 shadow-xl hover:shadow-2xl hover:-translate-y-1'
                }`}
            >
              {plan.popular && (
                <div className="absolute -top-5 inset-x-0 flex justify-center">
                  <Badge className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold px-6 py-1.5 shadow-lg border-none animate-pulse-slow">
                    Most Popular
                  </Badge>
                </div>
              )}

              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">{plan.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1 text-balance h-10">{plan.description}</p>
                  </div>
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${plan.color} text-white shadow-lg`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>

                <div className="mb-6 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold">
                    ₹{billingCycle === 'monthly' ? plan.price.monthly : plan.price.yearly}
                  </span>
                  <span className="text-muted-foreground text-sm font-medium">
                    /{billingCycle === 'yearly' ? 'yr' : 'mo'}
                  </span>
                </div>

                <div className="space-y-6 flex-1">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                      What's included
                    </p>
                    <ul className="space-y-3">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className={`mt-1 rounded-full p-0.5 bg-gradient-to-r ${plan.color}`}>
                            <Check className="w-3 h-3 text-white" />
                          </div>
                          <span className="text-sm text-foreground/90">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {plan.restrictions.length > 0 && (
                    <div className="pt-4 border-t border-dashed">
                      <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                        Restrictions
                      </p>
                      <ul className="space-y-3 opacity-60">
                        {plan.restrictions.map((restriction, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <div className="mt-1 rounded-full p-0.5 border border-muted-foreground/50">
                              <Shield className="w-3 h-3 text-muted-foreground" />
                            </div>
                            <span className="text-sm line-through decoration-muted-foreground/30">{restriction}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="pt-8 mt-auto">
                  <Button
                    variant={plan.buttonVariant}
                    className={`w-full h-12 text-base font-bold rounded-xl transition-all duration-300 ${plan.popular
                        ? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:shadow-lg hover:shadow-purple-500/25 text-white border-0'
                        : 'border-2'
                      }`}
                    onClick={() => {
                      if (onSelectPlan) onSelectPlan(plan.id);
                      if (onClose) onClose();
                    }}
                  >
                    Get Started with {plan.name}
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Trust Badges */}
      <div className="mt-16 flex flex-wrap justify-center items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Shield className="w-5 h-5 text-gray-500" /> SSL Secured
        </div>
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Zap className="w-5 h-5 text-gray-500" /> Instant Access
        </div>
        <div className="flex items-center gap-2 text-sm font-semibold">
          <HelpCircle className="w-5 h-5 text-gray-500" /> 24/7 Support
        </div>
      </div>
    </div>
  );

  if (isModal) {
    return (
      <Dialog open={isOpen} onOpenChange={(open: boolean) => !open && onClose && onClose()}>
        <DialogContent className="sm:max-w-[95vw] md:max-w-7xl w-full max-h-[90vh] overflow-y-auto p-0 border-none bg-transparent shadow-none overflow-x-hidden">
          <DialogHeader className="sr-only">
            <DialogTitle>Pricing Plans</DialogTitle>
          </DialogHeader>
          <div className="bg-background/95 backdrop-blur-xl rounded-3xl border shadow-2xl overflow-hidden relative">
            <div className="sticky top-0 right-0 z-50 flex justify-end p-4 bg-gradient-to-b from-background to-transparent">
            </div>
            {content}
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return content;
}

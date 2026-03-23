import { CreditCard, LogOut, Shield, Smartphone } from "lucide-react-native";
import { Alert, Text, View } from "react-native";

import { AnimatedPressable } from "@/components/AnimatedPressable";
import { GlassCard } from "@/components/GlassCard";
import { PlanBadge } from "@/components/PlanBadge";
import { Screen } from "@/components/Screen";
import { startSubscriptionCheckout } from "@/services/payments";
import { requestSMSTracking } from "@/services/sms";
import { useUserStore } from "@/store/useUserStore";
import { PLAN_PRICING } from "@/utils/constants";
import { PlanType } from "@/utils/types";

const upgradePlans: Exclude<PlanType, "free">[] = ["premium", "business"];

export default function ProfileScreen() {
  const user = useUserStore((state) => state.user);
  const setPlan = useUserStore((state) => state.setPlan);
  const logout = useUserStore((state) => state.logout);

  const handleUpgrade = async (planType: Exclude<PlanType, "free">) => {
    try {
      await startSubscriptionCheckout(planType);
      setPlan(planType);
      Alert.alert("Subscription updated", `Your ${PLAN_PRICING[planType].label} plan is now active.`);
    } catch (error) {
      Alert.alert("Payment incomplete", "The Razorpay checkout was cancelled or verification failed.");
    }
  };

  const enableSMS = async () => {
    try {
      const result = await requestSMSTracking();
      Alert.alert("SMS tracking ready", `Android adapter status: ${result.adapter}`);
    } catch (error) {
      Alert.alert("SMS tracking unavailable", (error as Error).message);
    }
  };

  return (
    <Screen>
      <Text className="text-3xl font-bold text-white">Profile</Text>

      <GlassCard className="mt-5">
        <Text className="text-2xl font-bold text-white">{user?.name}</Text>
        <Text className="mt-1 text-sm text-slate-400">{user?.email}</Text>
        <View className="mt-4">
          <PlanBadge planType={user?.planType ?? "free"} />
        </View>
      </GlassCard>

      <View className="mt-5 gap-4">
        <GlassCard>
          <View className="flex-row items-center">
            <View className="rounded-2xl bg-white/10 p-3">
              <Smartphone color="#67E8F9" size={18} />
            </View>
            <View className="ml-3 flex-1">
              <Text className="text-base font-semibold text-white">SMS auto tracking</Text>
              <Text className="mt-1 text-sm text-slate-400">
                Enable Android SMS permissions and start parsing UPI transactions automatically.
              </Text>
            </View>
          </View>
          <AnimatedPressable onPress={enableSMS} className="mt-4 rounded-[22px] bg-cyan-400 px-4 py-3">
            <Text className="text-center font-semibold text-slate-950">Activate SMS tracking</Text>
          </AnimatedPressable>
        </GlassCard>

        <GlassCard>
          <View className="flex-row items-center">
            <View className="rounded-2xl bg-white/10 p-3">
              <CreditCard color="#FDE68A" size={18} />
            </View>
            <View className="ml-3 flex-1">
              <Text className="text-base font-semibold text-white">Plans & billing</Text>
              <Text className="mt-1 text-sm text-slate-400">
                Upgrade for smart alerts, advanced analytics, or business-grade exports.
              </Text>
            </View>
          </View>
          <View className="mt-4 gap-3">
            {upgradePlans.map((planType) => (
              <AnimatedPressable
                key={planType}
                onPress={() => handleUpgrade(planType)}
                className="rounded-[24px] border border-white/10 bg-white/8 px-4 py-4"
              >
                <Text className="text-base font-semibold text-white">{PLAN_PRICING[planType].label}</Text>
                <Text className="mt-1 text-sm text-slate-400">₹{PLAN_PRICING[planType].amount}/month</Text>
              </AnimatedPressable>
            ))}
          </View>
        </GlassCard>

        <GlassCard>
          <View className="flex-row items-center">
            <View className="rounded-2xl bg-white/10 p-3">
              <Shield color="#86EFAC" size={18} />
            </View>
            <View className="ml-3 flex-1">
              <Text className="text-base font-semibold text-white">Security</Text>
              <Text className="mt-1 text-sm text-slate-400">
                JWT auth, secure storage, webhook verification, and rate limiting are enabled server-side.
              </Text>
            </View>
          </View>
        </GlassCard>

        <AnimatedPressable
          onPress={logout}
          className="mt-1 flex-row items-center justify-center rounded-[24px] bg-rose-500/90 px-4 py-4"
        >
          <LogOut color="#FFFFFF" size={18} />
          <Text className="ml-2 font-semibold text-white">Sign out</Text>
        </AnimatedPressable>
      </View>
    </Screen>
  );
}

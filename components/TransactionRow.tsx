import { Trash2, Pencil, ArrowDownCircle, ArrowUpCircle } from "lucide-react-native";
import { Text, View } from "react-native";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import Animated, { FadeInRight } from "react-native-reanimated";

import { AnimatedPressable } from "@/components/AnimatedPressable";
import { formatINR } from "@/utils/currency";
import { Transaction } from "@/utils/types";

export function TransactionRow({
  transaction,
  onDelete
}: {
  transaction: Transaction;
  onDelete: () => void;
}) {
  const debit = transaction.type === "debit";

  return (
    <Animated.View entering={FadeInRight.duration(350)}>
      <Swipeable
        renderRightActions={() => (
          <View className="ml-3 flex-row items-center gap-2">
            <AnimatedPressable className="rounded-2xl bg-amber-400/90 p-4">
              <Pencil color="#111827" size={18} />
            </AnimatedPressable>
            <AnimatedPressable className="rounded-2xl bg-rose-500/90 p-4" onPress={onDelete}>
              <Trash2 color="#FFFFFF" size={18} />
            </AnimatedPressable>
          </View>
        )}
      >
        <View className="mb-3 flex-row items-center rounded-[26px] border border-white/10 bg-white/8 p-4">
          <View
            className={`mr-3 h-12 w-12 items-center justify-center rounded-2xl ${
              debit ? "bg-rose-500/15" : "bg-emerald-500/15"
            }`}
          >
            {debit ? (
              <ArrowUpCircle color="#FB7185" size={22} />
            ) : (
              <ArrowDownCircle color="#34D399" size={22} />
            )}
          </View>
          <View className="flex-1">
            <Text className="text-base font-semibold text-white">{transaction.merchant ?? transaction.note}</Text>
            <Text className="mt-1 text-xs text-slate-400">
              {transaction.category} • {transaction.channel} • {transaction.source.toUpperCase()}
            </Text>
          </View>
          <View className="items-end">
            <Text className={`text-base font-bold ${debit ? "text-rose-300" : "text-emerald-300"}`}>
              {debit ? "-" : "+"}
              {formatINR(transaction.amount)}
            </Text>
            <Text className="mt-1 text-xs text-slate-400">
              {new Date(transaction.date).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short"
              })}
            </Text>
          </View>
        </View>
      </Swipeable>
    </Animated.View>
  );
}

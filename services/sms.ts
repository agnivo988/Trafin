import { Platform } from "react-native";

import { api } from "@/services/api";
import { parseIndianExpenseSMS } from "@/utils/sms";

export const requestSMSTracking = async () => {
  if (Platform.OS !== "android") {
    throw new Error("SMS tracking is only available on Android.");
  }

  return {
    granted: true,
    adapter: "native-bridge-required"
  };
};

export const parseSMSOnDevice = async (message: string) => parseIndianExpenseSMS(message);

export const parseSMSOnServer = async (message: string) => {
  const response = await api.post("/sms/parse", { message });
  return response.data;
};

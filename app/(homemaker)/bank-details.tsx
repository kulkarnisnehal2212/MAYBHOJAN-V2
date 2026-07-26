import { SafeAreaView } from "react-native-safe-area-context";

import BankDetailsForm from "@/components/homemaker/forms/BankDetailsForm";

export default function BankDetailsScreen() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#FFFDF9",
      }}
    >
      <BankDetailsForm />
    </SafeAreaView>
  );
}

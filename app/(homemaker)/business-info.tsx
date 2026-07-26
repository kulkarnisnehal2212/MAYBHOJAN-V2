import { SafeAreaView } from "react-native-safe-area-context";

import BusinessInfoForm from "@/components/homemaker/forms/BusinessInfoForm";

export default function BusinessInfoScreen() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#FFFDF9",
      }}
    >
      <BusinessInfoForm />
    </SafeAreaView>
  );
}

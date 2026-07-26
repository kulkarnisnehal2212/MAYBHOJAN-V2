import { useLocalSearchParams } from "expo-router";

import CustomerRegister from "./CustomerRegister";
import DeliveryRegister from "./DeliveryRegister";
import HomemakerRegister from "./HomemakerRegister";

export default function RegisterForm() {
  const { role } = useLocalSearchParams<{ role: string }>();

  switch (role) {
    case "homemaker":
      return <HomemakerRegister />;
    case "delivery":
      return <DeliveryRegister />;
    default:
      return <CustomerRegister />;
  }
}

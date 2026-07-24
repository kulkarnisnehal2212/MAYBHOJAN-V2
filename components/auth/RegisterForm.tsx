import { useLocalSearchParams } from "expo-router";

import CustomerRegister from "./CustomerRegister";
// import HomemakerRegister from "./HomemakerRegister";
// import DeliveryRegister from "./DeliveryRegister";

export default function RegisterForm() {
  const { role } = useLocalSearchParams<{
    role: string;
  }>();

  switch (role) {
    // case "homemaker":
    //   return <HomemakerRegister />;

    // case "delivery":
    //   return <DeliveryRegister />;

    default:
      return <CustomerRegister />;
  }
}

import { useLocalSearchParams } from "expo-router";

import CustomerRegister from "./CustomerRegister";
// import HomemakerRegister from "./HomemakerRegister";
// import DeliveryRegister from "./DeliveryRegister";
import BusinessInfoForm from "@/components/homemaker/forms/BusinessInfoForm";
import PersonalInfoForm from "@/components/delivery/forms/PersonalInfoForm";

export default function RegisterForm() {
  const { role } = useLocalSearchParams<{
    role: string;
  }>();

  switch (role) {
    case "homemaker":
      return <BusinessInfoForm />;

    case "delivery":
      return <PersonalInfoForm />;

    default:
      return <CustomerRegister />;
  }
}

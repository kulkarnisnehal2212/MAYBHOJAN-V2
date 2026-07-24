import { useState } from "react";
import { View } from "react-native";

import RoleCard from "./RoleCard";

const roles = [
  {
    id: "customer",
    title: "Customer",
    description: "Order delicious homemade meals.",
    icon: "person-outline",
  },
  {
    id: "homemaker",
    title: "Homemaker",
    description: "Cook and sell homemade food.",
    icon: "restaurant-outline",
  },
  {
    id: "delivery",
    title: "Delivery Partner",
    description: "Deliver meals and earn.",
    icon: "bicycle-outline",
  },
] as const;

interface Props {
  onRoleSelect(role: string): void;
}

export default function RoleList({ onRoleSelect }: Props) {
  const [selected, setSelected] = useState("");

  return (
    <View>
      {roles.map((role) => (
        <RoleCard
          key={role.id}
          icon={role.icon}
          title={role.title}
          description={role.description}
          selected={selected === role.id}
          onPress={() => {
            setSelected(role.id);
            onRoleSelect(role.id);
          }}
        />
      ))}
    </View>
  );
}

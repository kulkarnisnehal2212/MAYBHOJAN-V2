import { ApplicationProvider } from "@/store/application.store";
import { AuthProvider } from "@/store/auth.store";
import { PropsWithChildren } from "react";
import { PaperProvider } from "react-native-paper";

export default function RootProvider({ children }: PropsWithChildren) {
  return (
    <AuthProvider>
      <ApplicationProvider>
        <PaperProvider>{children}</PaperProvider>
      </ApplicationProvider>
    </AuthProvider>
  );
}

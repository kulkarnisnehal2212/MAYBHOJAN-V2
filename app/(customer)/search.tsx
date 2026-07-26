// app/(customer)/search.tsx — redirects to home with search focused
// Full search lives on the home screen; this tab just brings you there.
import { Redirect } from "expo-router";
export default function SearchScreen() {
  return <Redirect href="/(customer)" />;
}

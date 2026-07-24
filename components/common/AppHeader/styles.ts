import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },

  label: {
    marginBottom: 8,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",

    borderWidth: 1,
    borderColor: "#E5E7EB",

    borderRadius: 16,

    paddingHorizontal: 16,

    minHeight: 56,

    backgroundColor: "#FFFFFF",
  },

  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 14,
  },

  icon: {
    marginHorizontal: 6,
  },

  helper: {
    marginTop: 6,
    fontSize: 13,
    color: "#6B7280",
  },

  error: {
    marginTop: 6,
    fontSize: 13,
    color: "#EF4444",
  },
});

export default styles;

import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    marginBottom: 18,
  },

  label: {
    marginBottom: 8,
    fontSize: 14,
    color: "#3D2A1D",
    fontWeight: "600",
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",

    minHeight: 56,

    backgroundColor: "#FFFFFF",

    borderRadius: 18,

    borderWidth: 1,

    borderColor: "#E9DDD2",

    paddingHorizontal: 16,
  },

  input: {
    flex: 1,

    fontSize: 15,

    color: "#1F2937",

    paddingVertical: 16,
  },

  inputWithLeftIcon: {
    marginLeft: 12,
  },

  inputWithRightIcon: {
    marginRight: 12,
  },

  leftIcon: {
    justifyContent: "center",
    alignItems: "center",
  },

  rightIcon: {
    justifyContent: "center",
    alignItems: "center",
  },

  error: {
    marginTop: 6,
    marginLeft: 4,
    color: "#DC2626",
    fontSize: 12,
  },
});

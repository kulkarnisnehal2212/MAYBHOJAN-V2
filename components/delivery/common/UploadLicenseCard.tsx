// components/delivery/common/UploadLicenseCard.tsx

import AppText from "@/components/common/AppText";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";

interface Props {
  fileName?: string | null;
  uploaded?: boolean;
  onPress: () => void;
}

export default function UploadLicenseCard({ fileName, uploaded = false, onPress }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Ionicons name="card-outline" size={16} color="#F28C28" />
        <AppText variant="label" weight="bold" color="#1C0A00" style={{ marginLeft: 6 }}>
          Driving License Photo
        </AppText>
      </View>

      <Pressable
        style={[styles.uploadBox, uploaded && styles.uploadBoxDone]}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={uploaded ? "License uploaded, tap to change" : "Upload driving license"}
      >
        {uploaded ? (
          <>
            <View style={styles.successRing}>
              <View style={styles.successCircle}>
                <Ionicons name="checkmark" size={22} color="#FFFFFF" />
              </View>
            </View>
            <AppText variant="title" weight="bold" color="#16A34A" style={{ marginBottom: 4 }}>
              Uploaded Successfully
            </AppText>
            <AppText variant="caption" color="#6B7280">
              {fileName ?? "License file selected"}
            </AppText>
            <AppText variant="caption" color="#9CA3AF" style={{ marginTop: 6 }}>
              Tap to replace
            </AppText>
          </>
        ) : (
          <>
            <View style={styles.iconCircle}>
              <Ionicons name="camera-outline" size={30} color="#F28C28" />
            </View>
            <AppText variant="label" weight="bold" color="#B35A00" style={{ marginBottom: 4 }}>
              Upload Driving License
            </AppText>
            <AppText variant="caption" color="#9C8070">
              PNG · JPG · Maximum 5 MB
            </AppText>
          </>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  uploadBox: {
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: "#F0C090",
    borderRadius: 20,
    backgroundColor: "#FFFDF9",
    minHeight: 176,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 28,
  },
  uploadBoxDone: {
    borderStyle: "solid",
    borderColor: "#86EFAC",
    backgroundColor: "#F0FDF4",
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#FFF0E0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  successRing: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#DCFCE7",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  successCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#22C55E",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#22C55E",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
});

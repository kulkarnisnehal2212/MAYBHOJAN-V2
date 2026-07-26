import { Pressable, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import AppText from "@/components/common/AppText";

interface UploadLicenseCardProps {
  fileName?: string | null;
  uploaded?: boolean;
  onPress: () => void;
}

export default function UploadLicenseCard({
  fileName,
  uploaded = false,
  onPress,
}: UploadLicenseCardProps) {
  return (
    <View style={styles.container}>
      <AppText variant="label" weight="bold" style={styles.heading}>
        Driving License
      </AppText>

      <Pressable style={styles.uploadBox} onPress={onPress}>
        {uploaded ? (
          <>
            <View style={styles.successCircle}>
              <Ionicons name="checkmark" size={26} color="#FFFFFF" />
            </View>

            <AppText variant="title" weight="bold" style={styles.successTitle}>
              Uploaded Successfully
            </AppText>

            <AppText variant="bodySmall" color="#6B7280">
              {fileName}
            </AppText>
          </>
        ) : (
          <>
            <View style={styles.iconCircle}>
              <Ionicons name="camera-outline" size={34} color="#C56A18" />
            </View>

            <AppText variant="button" color="#C56A18" style={styles.uploadText}>
              Upload Driving License
            </AppText>

            <AppText variant="caption" color="#8B8B8B">
              PNG • JPG • Maximum 5 MB
            </AppText>
          </>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },

  heading: {
    marginBottom: 12,
    color: "#2B2B2B",
  },

  uploadBox: {
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: "#E7C6A5",
    borderRadius: 20,
    backgroundColor: "#FFFDFC",
    height: 180,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  iconCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "#FFE8D5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  successCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "#34A853",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  uploadText: {
    marginBottom: 6,
  },

  successTitle: {
    marginBottom: 6,
  },
});

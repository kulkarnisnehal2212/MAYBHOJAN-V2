import { useState } from "react";
import { router } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import DateTimePickerModal from "react-native-modal-datetime-picker";

import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

import AppButton from "@/components/common/AppButton";
import AppInput from "@/components/common/AppInput";
import AppText from "@/components/common/AppText";

export default function CompleteProfileForm() {
  const [image, setImage] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");

  const [dob, setDob] = useState("");

  const [gender, setGender] = useState("");

  const [about, setAbout] = useState("");

  const [showPicker, setShowPicker] = useState(false);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleConfirm = (date: Date) => {
    const formatted = date.toLocaleDateString("en-GB");

    setDob(formatted);

    setShowPicker(false);
  };

  const isValid = fullName.trim() && dob && gender && about.trim();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {/* <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color="#222" />
      </Pressable> */}

      <AppText variant="h3" align="center">
        Complete Your Profile
      </AppText>

      <Pressable style={styles.imageWrapper} onPress={pickImage}>
        {image ? (
          <Image source={{ uri: image }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Ionicons name="person-outline" size={42} color="#666" />
          </View>
        )}

        <View style={styles.cameraBadge}>
          <Ionicons name="camera" size={16} color="#fff" />
        </View>
      </Pressable>

      <AppText align="center" style={styles.photoText}>
        Add a profile photo (Optional)
      </AppText>

      <AppInput
        label="Full Name"
        placeholder="Enter your full name"
        value={fullName}
        onChangeText={setFullName}
      />

      <AppText variant="label" style={styles.label}>
        Date of Birth
      </AppText>

      <Pressable style={styles.dateInput} onPress={() => setShowPicker(true)}>
        <Ionicons name="calendar-outline" size={20} color="#FF6B35" />

        <AppText style={styles.dateText}>{dob || "dd-mm-yyyy"}</AppText>

        <Ionicons name="chevron-forward" size={18} color="#999" />
      </Pressable>

      <AppText variant="label" style={styles.label}>
        Gender
      </AppText>

      <View style={styles.genderRow}>
        {[
          {
            title: "Male",
            icon: "gender-male",
          },
          {
            title: "Female",
            icon: "gender-female",
          },
          {
            title: "Other",
            icon: "gender-transgender",
          },
        ].map((item) => (
          <Pressable
            key={item.title}
            style={[
              styles.genderCard,
              gender === item.title && styles.selectedGender,
            ]}
            onPress={() => setGender(item.title)}
          >
            <MaterialCommunityIcons
              name={item.icon as any}
              size={22}
              color={gender === item.title ? "#fff" : "#FF6B35"}
            />

            <AppText
              style={{
                marginTop: 6,
                color: gender === item.title ? "#fff" : "#444",
              }}
            >
              {item.title}
            </AppText>
          </Pressable>
        ))}
      </View>

      <AppText variant="label" style={styles.label}>
        Tell us what you love about food
      </AppText>

      <TextInput
        multiline
        numberOfLines={5}
        value={about}
        onChangeText={setAbout}
        placeholder="e.g. I love authentic home cooked meals and enjoy trying different regional cuisines."
        textAlignVertical="top"
        style={styles.aboutInput}
      />

      <AppButton
        title="Continue"
        disabled={!isValid}
        // onPress={() => router.replace("/(customer)/location-permission")}
        style={styles.button}
      />

      <DateTimePickerModal
        isVisible={showPicker}
        mode="date"
        maximumDate={new Date()}
        onConfirm={handleConfirm}
        onCancel={() => setShowPicker(false)}
      />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  content: {
    paddingHorizontal: 24,
    paddingTop: 55,
    paddingBottom: 40,
  },

  backButton: {
    position: "absolute",
    top: 55,
    left: 24,
    zIndex: 10,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },

  imageWrapper: {
    alignSelf: "center",
    marginTop: 36,
    marginBottom: 12,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D8DDF8",
  },

  cameraBadge: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FF6B35",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },

  photoText: {
    marginBottom: 28,
    color: "#6B7280",
    fontSize: 14,
  },

  label: {
    marginTop: 20,
    marginBottom: 8,
    color: "#374151",
    fontWeight: "600",
  },

  dateInput: {
    height: 56,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    backgroundColor: "#FFFFFF",
  },

  dateText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: "#111827",
  },

  genderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
  },

  genderCard: {
    width: "31%",
    height: 82,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  selectedGender: {
    backgroundColor: "#FF6B35",
    borderColor: "#FF6B35",
  },

  aboutInput: {
    minHeight: 120,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 16,
    fontSize: 15,
    color: "#111827",
    backgroundColor: "#FFFFFF",
    marginTop: 4,
  },

  button: {
    marginTop: 32,
    marginBottom: 10,
  },
});

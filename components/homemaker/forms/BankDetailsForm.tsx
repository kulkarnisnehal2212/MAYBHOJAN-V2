// components/homemaker/forms/BankDetailsForm.tsx
// Step 2 — bank account for payouts.

import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, StyleSheet, View } from "react-native";

import AppInput from "@/components/common/AppInput";
import AppText from "@/components/common/AppText";
import {
    BankDetailsFormData,
    bankDetailsSchema,
} from "@/validations/homemaker.validation";

import InfoCard from "../common/InfoCard";
import SectionCard from "../common/SectionCard";
import OnboardingLayout from "../layout/OnboardingLayout";

import { useApplicationStore } from "@/store/application.store";
import { useAuth } from "@/store/auth.store";

export default function BankDetailsForm() {
  const { user, updateVerification } = useAuth();
  const { submitHomemaker } = useApplicationStore();
  const [submitting, setSubmitting] = useState(false);

  const params = useLocalSearchParams<{
    kitchenName: string;
    ownerName: string;
    fssaiNumber: string;
    address: string;
  }>();

  const { control, handleSubmit } = useForm<BankDetailsFormData>({
    resolver: zodResolver(bankDetailsSchema),
    defaultValues: {
      accountHolder: "",
      bankName: "",
      accountNumber: "",
      confirmAccountNumber: "",
      ifscCode: "",
    },
    mode: "onTouched",
  });

  const onSubmit = async (data: BankDetailsFormData) => {
    try {
      setSubmitting(true);
      submitHomemaker({
        applicantId: user?.id ?? "HM_UNAUTH",
        applicantName: user?.name ?? params.ownerName ?? "Homemaker",
        email: user?.email ?? "",
        phone: user?.phone ?? "",
        kitchenName: params.kitchenName ?? "My Kitchen",
        ownerName: params.ownerName ?? user?.name ?? "Homemaker",
        fssaiNumber: params.fssaiNumber ?? "",
        bankName: data.bankName,
        accountNumber: data.accountNumber,
        ifscCode: data.ifscCode,
      });
      updateVerification("SUBMITTED");
      router.replace("/(homemaker)/application-submitted");
    } catch {
      Alert.alert("Submission Failed", "Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <OnboardingLayout
      title="Payout Details"
      subtitle="Your earnings will be deposited directly into this account after each order cycle."
      currentStep={2}
      onContinue={handleSubmit(onSubmit)}
      loading={submitting}
    >
      {/* ── Account Info ── */}
      <SectionCard
        title="Bank Account"
        subtitle="Must be a savings or current account in your name"
        icon="card-outline"
      >
        <Controller
          control={control}
          name="accountHolder"
          render={({ field, fieldState }) => (
            <AppInput
              label="Account Holder Name"
              placeholder="As printed on your passbook"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              autoCapitalize="words"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="bankName"
          render={({ field, fieldState }) => (
            <AppInput
              label="Bank Name"
              placeholder="e.g. HDFC Bank"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              autoCapitalize="words"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="accountNumber"
          render={({ field, fieldState }) => (
            <AppInput
              label="Account Number"
              keyboardType="number-pad"
              placeholder="Enter account number"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="confirmAccountNumber"
          render={({ field, fieldState }) => (
            <AppInput
              label="Confirm Account Number"
              keyboardType="number-pad"
              placeholder="Re-enter to confirm"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="ifscCode"
          render={({ field, fieldState }) => (
            <AppInput
              label="IFSC Code"
              placeholder="e.g. HDFC0001234"
              autoCapitalize="characters"
              value={field.value}
              onChangeText={(t) => field.onChange(t.toUpperCase())}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />
      </SectionCard>

      {/* ── Payout schedule note ── */}
      <View style={styles.scheduleCard}>
        <View style={styles.scheduleRow}>
          <View style={styles.scheduleIcon}>
            <Ionicons name="calendar-outline" size={18} color="#F28C28" />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="label" weight="bold" color="#1C0A00">
              Weekly Payouts
            </AppText>
            <AppText variant="caption" color="#7A6E64" style={{ marginTop: 2, lineHeight: 18 }}>
              Earnings are settled every Monday for the previous week's orders.
            </AppText>
          </View>
        </View>
      </View>

      <InfoCard
        title="Secure & Encrypted"
        description="Your bank details are encrypted with bank-grade security and used only to transfer your earnings. MayBhojan never stores your full account number in plain text."
      />
    </OnboardingLayout>
  );
}

const styles = StyleSheet.create({
  scheduleCard: {
    backgroundColor: "#FFF9F0",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#FFE0B2",
    marginBottom: 4,
  },
  scheduleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  scheduleIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#FFF3E0",
    justifyContent: "center",
    alignItems: "center",
  },
});

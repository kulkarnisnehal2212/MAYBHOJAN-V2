import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";

import AppInput from "@/components/common/AppInput";
import {
  bankDetailsSchema,
  BankDetailsFormData,
} from "@/validations/homemaker.validation";

import OnboardingLayout from "../layout/OnboardingLayout";
import SectionCard from "../common/SectionCard";
import InfoCard from "../common/InfoCard";

export default function BankDetailsForm() {
  const { control, handleSubmit } = useForm<BankDetailsFormData>({
    resolver: zodResolver(bankDetailsSchema),

    defaultValues: {
      accountHolder: "",
      bankName: "",
      accountNumber: "",
      confirmAccountNumber: "",
      ifscCode: "",
    },
  });

  const onSubmit = (data: BankDetailsFormData) => {
    console.log("Bank Details:", data);

    // TODO:
    // Save to API

    router.replace("/(homemaker)/application-submitted");
  };

  return (
    <OnboardingLayout
      title="Bank Details"
      subtitle="Add your bank account to receive payments securely."
      currentStep={2}
      onContinue={handleSubmit(onSubmit)}
      onSaveDraft={() => console.log("Draft Saved")}
    >
      <SectionCard
        title="Bank Information"
        subtitle="Your earnings will be deposited into this account."
      >
        <Controller
          control={control}
          name="accountHolder"
          render={({ field, fieldState }) => (
            <AppInput
              label="Account Holder Name"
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
              autoCapitalize="characters"
              value={field.value}
              onChangeText={(text) => field.onChange(text.toUpperCase())}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />
      </SectionCard>

      <InfoCard
        title="Secure Payments"
        description="Your bank details are securely encrypted and will only be used to transfer your earnings."
      />
    </OnboardingLayout>
  );
}

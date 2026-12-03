import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useApplications } from "../context/ApplicationContext";
import {
  applicationSchema,
  type ApplicationValues,
} from "../schemas/applicationSchema";
import Field from "./Field";

const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

const ApplicationForm = () => {
  const router = useRouter();

  const { addApplication } = useApplications();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationValues>({
    resolver: zodResolver(applicationSchema),

    mode: "onSubmit",

    defaultValues: {
      company: "",
      jobTitle: "",
      location: "",
      dateApplied: "",
      status: "Applied",
      salaryMin: "",
      salaryMax: "",
      interviewDate: "",
      offerAmount: "",
      contactEmail: "",
      notes: "",
    },
  });

  const onSubmit = async (values: ApplicationValues) => {
    const saved = await addApplication(values);
    if (!saved) {
      Alert.alert(
        "Could not save",
        "Please try again. Your form has not been cleared.",
      );
      return;
    }
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.body}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Job Application</Text>
        <Text style={styles.intro}>
          Enter the details of your job application.
        </Text>

        <Controller
          control={control}
          name="company"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Company"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.company?.message}
              placeholder="e.g. Boston Dynamics"
            />
          )}
        />

        <Controller
          control={control}
          name="jobTitle"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Job Title"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.jobTitle?.message}
              placeholder="e.g. Robotics Engineer"
            />
          )}
        />

        <Controller
          control={control}
          name="location"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Location"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.location?.message}
              placeholder="e.g. Calgary or Remote"
            />
          )}
        />

        <Controller
          control={control}
          name="dateApplied"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Date Applied"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.dateApplied?.message}
              placeholder="YYYY-MM-DD"
              hint="Use the format YYYY-MM-DD"
            />
          )}
        />

        <Controller
          control={control}
          name="status"
          render={({ field }) => (
            <View style={styles.statusSection}>
              <Text style={styles.label}>Status</Text>
              <View style={styles.statusRow}>
                {STATUSES.map((s) => (
                  <Pressable
                    key={s}
                    onPress={() => field.onChange(s)}
                    style={[
                      styles.option,
                      field.value === s && s === "Applied" && styles.applied,
                      field.value === s &&
                        s === "Interview" &&
                        styles.interview,
                      field.value === s && s === "Offer" && styles.offer,
                      field.value === s && s === "Rejected" && styles.rejected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        field.value === s && styles.selectedText,
                      ]}
                    >
                      {s}
                    </Text>
                  </Pressable>
                ))}
              </View>
              {errors.status?.message ? (
                <Text style={styles.error}>{errors.status.message}</Text>
              ) : null}

              <Controller
                control={control}
                name="interviewDate"
                render={({ field: { value, onChange, onBlur } }) =>
                  field.value === "Interview" ? (
                    <Field
                      label="Interview Date"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={errors.interviewDate?.message}
                      placeholder="YYYY-MM-DD"
                      hint="Use the format YYYY-MM-DD"
                    />
                  ) : errors.interviewDate?.message ? (
                    <View style={styles.hiddenError}>
                      <Text style={styles.label}>Interview Date</Text>
                      <Text style={styles.error}>
                        {errors.interviewDate.message}
                      </Text>
                      <Pressable onPress={() => onChange("")}>
                        <Text style={styles.clearText}>
                          Clear interview date
                        </Text>
                      </Pressable>
                    </View>
                  ) : (
                    <View />
                  )
                }
              />

              <Controller
                control={control}
                name="offerAmount"
                render={({ field: { value, onChange, onBlur } }) =>
                  field.value === "Offer" ? (
                    <Field
                      label="Offer Amount"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={errors.offerAmount?.message}
                      placeholder="e.g. 125000"
                      keyboardType="number-pad"
                    />
                  ) : errors.offerAmount?.message ? (
                    <View style={styles.hiddenError}>
                      <Text style={styles.label}>Offer Amount</Text>
                      <Text style={styles.error}>
                        {errors.offerAmount.message}
                      </Text>
                      <Pressable onPress={() => onChange("")}>
                        <Text style={styles.clearText}>Clear offer amount</Text>
                      </Pressable>
                    </View>
                  ) : (
                    <View />
                  )
                }
              />
            </View>
          )}
        />

        <Controller
          control={control}
          name="salaryMin"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Minimum Salary (optional)"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.salaryMin?.message}
              placeholder="e.g. 100000"
              keyboardType="number-pad"
            />
          )}
        />

        <Controller
          control={control}
          name="salaryMax"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Maximum Salary (optional)"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.salaryMax?.message}
              placeholder="e.g. 150000"
              keyboardType="number-pad"
            />
          )}
        />

        <Controller
          control={control}
          name="contactEmail"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Contact Email (optional)"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.contactEmail?.message}
              placeholder="recruiter@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          )}
        />

        <Controller
          control={control}
          name="notes"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Notes (optional)"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.notes?.message}
              placeholder="Additional application details..."
              hint={`${value.length}/500`}
              multiline
            />
          )}
        />

        <Pressable
          style={[styles.button, isSubmitting && styles.buttonOff]}
          disabled={isSubmitting}
          onPress={() => handleSubmit(onSubmit)()}
        >
          <Text style={styles.buttonText}>
            {isSubmitting ? "Saving..." : "Save Application"}
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
export default ApplicationForm;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F8FAFC" },
  body: { padding: 16, gap: 16 },
  title: { fontSize: 24, fontWeight: "bold", color: "#111827" },
  intro: { fontSize: 14, color: "#6B7280" },
  statusSection: { gap: 10 },
  label: { fontSize: 15, fontWeight: "600", color: "#111827" },
  statusRow: { flexDirection: "row", gap: 6 },
  option: {
    flex: 1,
    backgroundColor: "#E5E7EB",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 3,
    alignItems: "center",
  },
  optionText: { fontSize: 12, fontWeight: "600", color: "#374151" },
  applied: { backgroundColor: "#2563EB" },
  interview: { backgroundColor: "#B45309" },
  offer: { backgroundColor: "#15803D" },
  rejected: { backgroundColor: "#DC2626" },
  selectedText: { color: "#FFFFFF" },
  error: { color: "#DC2626", fontSize: 13 },
  hiddenError: {
    backgroundColor: "#FEF2F2",
    borderColor: "#DC2626",
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    gap: 6,
  },
  clearText: { color: "#1D4ED8", fontSize: 14, fontWeight: "600" },
  button: {
    backgroundColor: "#1D4ED8",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  buttonOff: { backgroundColor: "#94A3B8" },
  buttonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
});

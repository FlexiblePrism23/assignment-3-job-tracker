import type { TextInputProps } from "react-native";
import { StyleSheet, Text, TextInput, View } from "react-native";

type Props = TextInputProps & {
  label: string;
  error?: string;
  hint?: string;
};

const Field = ({ label, error, hint, ...rest }: Props) => {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={[styles.input, error ? styles.inputBad : null]}
        accessibilityLabel={label}
        placeholderTextColor="#64748B"
        {...rest}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}
      {!error && hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
};

export default Field;

const styles = StyleSheet.create({
  wrap: {
    gap: 6,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#14532D",
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E1EBE3",
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: "#14532D",
  },
  inputBad: {
    borderColor: "#DC2626",
    backgroundColor: "#FEF2F2",
  },
  error: {
    fontSize: 13,
    color: "#DC2626",
  },
  hint: {
    fontSize: 13,
    color: "#6B7280",
    textAlign: "right",
  },
});

import AsyncStorage from "@react-native-async-storage/async-storage";
import type { ApplicationValues } from "../schemas/applicationSchema";

export type Application = ApplicationValues & { id: string };
const STORAGE_KEY = "applications";

export const loadApplications = async () => {
  const saved = await AsyncStorage.getItem(STORAGE_KEY);
  if (saved === null) return [];
  return JSON.parse(saved) as Application[];
};

export const saveApplications = async (applications: Application[]) => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
};

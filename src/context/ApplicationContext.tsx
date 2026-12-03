import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { ApplicationValues } from "../schemas/applicationSchema";
import {
  loadApplications,
  saveApplications,
  type Application,
} from "../storage/applicationStorage";

type ApplicationsValue = {
  applications: Application[];
  loading: boolean;
  loadError: string;
  addApplication: (values: ApplicationValues) => Promise<boolean>;
  updateApplication: (
    id: string,
    values: ApplicationValues,
  ) => Promise<boolean>;
  removeApplication: (id: string) => Promise<boolean>;
};
const ApplicationContext = createContext<ApplicationsValue | undefined>(
  undefined,
);

type Props = { children: ReactNode };
const ApplicationProvider = ({ children }: Props) => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const saved = await loadApplications();
        setApplications(saved);
      } catch (problem) {
        setLoadError("Could not load saved applications.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const saveList = async (next: Application[]) => {
    if (loading || loadError.length > 0) return false;
    try {
      await saveApplications(next);
      setApplications(next);
      return true;
    } catch (problem) {
      return false;
    }
  };

  const addApplication = async (values: ApplicationValues) => {
    const application: Application = { ...values, id: Date.now().toString() };
    const next = [...applications, application];
    return await saveList(next);
  };

  const updateApplication = async (id: string, values: ApplicationValues) => {
    const next = applications.map((application) =>
      application.id === id ? { ...values, id: application.id } : application,
    );
    return await saveList(next);
  };

  const removeApplication = async (id: string) => {
    const next = applications.filter((application) => application.id !== id);
    return await saveList(next);
  };

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        loading,
        loadError,
        addApplication,
        updateApplication,
        removeApplication,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
};

export const useApplications = (): ApplicationsValue => {
  const value = useContext(ApplicationContext);
  if (value === undefined) {
    throw new Error(
      "useApplications was called outside an ApplicationProvider",
    );
  }
  return value;
};

export default ApplicationProvider;

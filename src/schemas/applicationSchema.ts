import { z } from "zod";

const getToday = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

export const applicationSchema = z
  .object({
    company: z.string().trim().min(1, "Enter the company name"),
    jobTitle: z.string().trim().min(1, "Enter the job title"),
    location: z.string().trim().min(1, "Enter a city or Remote"),
    dateApplied: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Use the format YYYY-MM-DD"),
    status: z.enum(
      ["Applied", "Interview", "Offer", "Rejected"],
      "Select an application status",
    ),
    salaryMin: z
      .string()
      .regex(/^\d*$/, "Enter a whole number without $ or commas"),
    salaryMax: z
      .string()
      .regex(/^\d*$/, "Enter a whole number without $ or commas"),
    interviewDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Use the format YYYY-MM-DD")
      .or(z.literal("")),
    offerAmount: z
      .string()
      .regex(/^\d*$/, "Enter a whole number without $ or commas"),
    contactEmail: z
      .email("Enter a valid email or leave it empty")
      .or(z.literal("")),
    notes: z.string().max(500, "Notes cannot exceed 500 characters"),
  })
  // Rule 1
  .refine((data) => data.dateApplied <= getToday(), {
    message: "The application date cannot be in the future",
    path: ["dateApplied"],
  })
  // Rule 2
  .refine(
    (data) =>
      data.salaryMin === "" ||
      data.salaryMax === "" ||
      Number(data.salaryMax) >= Number(data.salaryMin),
    {
      message: "Maximum salary must be at least the minimum salary",
      path: ["salaryMax"],
    },
  )
  // Rule 3
  .refine((data) => data.status !== "Interview" || data.interviewDate !== "", {
    message: "Enter the interview date",
    path: ["interviewDate"],
  })
  // Rule 4
  .refine(
    (data) =>
      data.interviewDate === "" || data.interviewDate >= data.dateApplied,
    {
      message: "The interview date cannot be before the application date",
      path: ["interviewDate"],
    },
  )
  // Rule 5
  .refine((data) => data.status !== "Offer" || data.offerAmount !== "", {
    message: "Enter the offer amount",
    path: ["offerAmount"],
  })
  // Rule 6
  .refine((data) => data.status === "Offer" || data.offerAmount === "", {
    message: "Clear the offer amount when the status is not Offer",
    path: ["offerAmount"],
  });

export type ApplicationValues = z.infer<typeof applicationSchema>;

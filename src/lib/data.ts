import { addDays, subDays } from "date-fns";

export type TaskStatus = "Completed" | "In Progress" | "Not Started" | "Delayed";

export type Task = {
  id: string;
  name: string;
  assignee: string;
  startDate: Date;
  endDate: Date;
  status: TaskStatus;
};

const today = new Date();

export const mockTasks: Task[] = [
  {
    id: "TASK-8782",
    name: "Foundation and Site Prep",
    assignee: "Alex Johnson",
    startDate: subDays(today, 25),
    endDate: subDays(today, 15),
    status: "Completed",
  },
  {
    id: "TASK-7878",
    name: "Framing and Structural Work",
    assignee: "Maria Garcia",
    startDate: subDays(today, 16),
    endDate: subDays(today, 5),
    status: "Completed",
  },
  {
    id: "TASK-7839",
    name: "Roofing and Exterior Finishes",
    assignee: "John Smith",
    startDate: subDays(today, 6),
    endDate: addDays(today, 2),
    status: "In Progress",
  },
  {
    id: "TASK-2787",
    name: "Plumbing and Electrical Rough-in",
    assignee: "Samantha Lee",
    startDate: subDays(today, 2),
    endDate: addDays(today, 5),
    status: "In Progress",
  },
  {
    id: "TASK-4399",
    name: "HVAC Installation",
    assignee: "David Chen",
    startDate: addDays(today, 1),
    endDate: addDays(today, 8),
    status: "Delayed",
  },
  {
    id: "TASK-8623",
    name: "Insulation and Drywall",
    assignee: "Emily White",
    startDate: addDays(today, 6),
    endDate: addDays(today, 14),
    status: "Not Started",
  },
  {
    id: "TASK-1021",
    name: "Interior Finishes (Flooring, Painting)",
    assignee: "Michael Brown",
    startDate: addDays(today, 15),
    endDate: addDays(today, 25),
    status: "Not Started",
  },
  {
    id: "TASK-4931",
    name: "Final Landscaping and Cleanup",
    assignee: "Jessica Miller",
    startDate: addDays(today, 26),
    endDate: addDays(today, 32),
    status: "Not Started",
  },
];

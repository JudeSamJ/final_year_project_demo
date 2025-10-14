"use client";

import { useState } from "react";
import type { Task } from "@/lib/data";
import { mockTasks } from "@/lib/data";
import ActivityTracker from "@/components/dashboard/activity-tracker";

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);

  const handleAddTask = (task: Omit<Task, "id">) => {
    setTasks((prev) => [
      ...prev,
      { ...task, id: `TASK-${Math.floor(Math.random() * 9000) + 1000}` },
    ]);
  };

  return (
    <div>
      <ActivityTracker tasks={tasks} onAddTask={handleAddTask} />
    </div>
  );
}

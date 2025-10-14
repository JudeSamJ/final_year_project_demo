"use client";

import { useState } from "react";
import type { Task } from "@/lib/data";
import { mockTasks } from "@/lib/data";
import ActivityTracker from "@/components/dashboard/activity-tracker";
import ProgressVisuals from "@/components/dashboard/progress-visuals";
import AiInsights from "@/components/dashboard/ai-insights";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle, Clock, TriangleAlert } from "lucide-react";

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);

  const handleAddTask = (task: Omit<Task, "id">) => {
    setTasks((prev) => [
      ...prev,
      { ...task, id: `TASK-${Math.floor(Math.random() * 9000) + 1000}` },
    ]);
  };
  
  const summary = tasks.reduce(
    (acc, task) => {
      if (task.status === "Completed") acc.completed++;
      if (task.status === "In Progress") acc.inProgress++;
      if (task.status === "Delayed") acc.delayed++;
      return acc;
    },
    { completed: 0, inProgress: 0, delayed: 0 }
  );

  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium font-body">Total Tasks</CardTitle>
            <div className="h-4 w-4 text-muted-foreground">{tasks.length}</div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">{tasks.length}</div>
            <p className="text-xs text-muted-foreground">All tasks in project scope</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium font-body">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">{summary.completed}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((summary.completed / tasks.length) * 100)}% of total tasks
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium font-body">In Progress</CardTitle>
            <Clock className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">{summary.inProgress}</div>
            <p className="text-xs text-muted-foreground">
              Tasks currently active
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium font-body">Delayed</CardTitle>
            <TriangleAlert className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">{summary.delayed}</div>
            <p className="text-xs text-muted-foreground">
              Tasks behind schedule
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6">
        <div className="lg:col-span-3">
          <ActivityTracker tasks={tasks} onAddTask={handleAddTask} />
        </div>
        <div className="lg:col-span-2">
          <ProgressVisuals tasks={tasks} />
        </div>
      </div>

      <div>
        <AiInsights tasks={tasks} />
      </div>
    </div>
  );
}

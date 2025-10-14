"use client";

import { useState } from "react";
import type { Task } from "@/lib/data";
import { mockTasks } from "@/lib/data";
import ProgressVisuals from "@/components/dashboard/progress-visuals";

export default function ReportsPage() {
  const [tasks] = useState<Task[]>(mockTasks);

  return (
    <div>
      <ProgressVisuals tasks={tasks} />
    </div>
  );
}

"use client";

import type { Task } from "@/lib/data";
import { addDays, differenceInDays, eachDayOfInterval, max, min } from "date-fns";
import { useMemo } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, Line, ComposedChart } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  ChartContainer,
  ChartTooltipContent
} from "@/components/ui/chart";
import { GanttChart } from "./gantt-chart";

export default function ProgressVisuals({ tasks }: { tasks: Task[] }) {
  const chartData = useMemo(() => {
    if (tasks.length === 0) return [];

    const startDates = tasks.map(task => task.startDate);
    const endDates = tasks.map(task => task.endDate);
    const projectStart = min(startDates);
    const projectEnd = max(endDates);
    const projectDuration = differenceInDays(projectEnd, projectStart);
    const totalTasks = tasks.length;
    
    const dateIntervals = eachDayOfInterval({ start: projectStart, end: projectEnd });
    
    const idealBurndown = totalTasks / projectDuration;

    return dateIntervals.map((date, index) => {
      const completedTasks = tasks.filter(task => task.status === 'Completed' && task.endDate <= date).length;
      return {
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        "Ideal Progress": Math.max(0, parseFloat((totalTasks - idealBurndown * index).toFixed(2))),
        "Actual Progress": totalTasks - completedTasks,
      };
    });
  }, [tasks]);

  const chartConfig = {
    "Ideal Progress": {
      label: "Ideal Progress",
      color: "hsl(var(--muted-foreground))",
    },
    "Actual Progress": {
      label: "Actual Progress",
      color: "hsl(var(--primary))",
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Progress Visualization</CardTitle>
        <CardDescription>
          Visual overview of project timeline and progress.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="burndown">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="burndown">Burndown Chart</TabsTrigger>
            <TabsTrigger value="gantt">Gantt Chart</TabsTrigger>
          </TabsList>
          <TabsContent value="burndown">
            <div className="h-[350px] w-full pt-4">
               <ChartContainer config={chartConfig} className="h-full w-full">
                <ComposedChart
                  data={chartData}
                  margin={{
                    top: 5,
                    right: 20,
                    left: -10,
                    bottom: 0,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                  <Tooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Line type="monotone" dataKey="Ideal Progress" stroke="hsl(var(--muted-foreground))" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                  <Line type="monotone" dataKey="Actual Progress" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                </ComposedChart>
              </ChartContainer>
            </div>
          </TabsContent>
          <TabsContent value="gantt">
            <div className="h-[350px] w-full pt-4">
              <GanttChart tasks={tasks} />
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

"use client";

import type { Task, TaskStatus } from "@/lib/data";
import { addDays, differenceInDays, format, min, max } from "date-fns";
import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const statusColors: Record<TaskStatus, string> = {
    "Completed": "bg-green-500",
    "In Progress": "bg-blue-500",
    "Delayed": "bg-yellow-500",
    "Not Started": "bg-gray-400",
};

export function GanttChart({ tasks }: { tasks: Task[] }) {
    const { dateRange, totalDays } = useMemo(() => {
        if (tasks.length === 0) {
            const today = new Date();
            return { dateRange: { start: today, end: addDays(today, 30) }, totalDays: 31 };
        }
        const startDates = tasks.map((task) => task.startDate);
        const endDates = tasks.map((task) => task.endDate);
        const projectStart = min(startDates);
        const projectEnd = max(endDates);
        return {
            dateRange: { start: projectStart, end: projectEnd },
            totalDays: differenceInDays(projectEnd, projectStart) + 1
        };
    }, [tasks]);

    const timeline = useMemo(() => {
        const days = [];
        for (let i = 0; i < totalDays; i++) {
            days.push(addDays(dateRange.start, i));
        }
        return days;
    }, [dateRange.start, totalDays]);
    
    if (tasks.length === 0) {
        return <div className="flex items-center justify-center h-full text-muted-foreground">No tasks to display.</div>
    }

    return (
        <TooltipProvider>
            <div className="overflow-x-auto rounded-lg border">
                <div className="grid min-w-max" style={{ gridTemplateColumns: `200px repeat(${totalDays}, minmax(40px, 1fr))` }}>
                    <div className="sticky left-0 z-10 p-2 font-semibold bg-card border-r border-b">Task Name</div>
                    {timeline.map((day, i) => (
                        <div key={i} className="text-center p-2 text-xs border-b">
                            {format(day, 'MMM d')}
                        </div>
                    ))}
                    
                    {tasks.map((task, taskIndex) => {
                        const offset = differenceInDays(task.startDate, dateRange.start) + 1;
                        const duration = differenceInDays(task.endDate, task.startDate) + 1;

                        return (
                            <div key={task.id} className="contents">
                                <div className={cn(
                                    "sticky left-0 z-10 whitespace-nowrap overflow-hidden text-ellipsis p-2 text-sm border-r",
                                    taskIndex < tasks.length - 1 ? "border-b" : ""
                                )}>{task.name}</div>
                                <div className="col-span-full relative" style={{ gridColumn: `2 / span ${totalDays}`, gridRow: `${taskIndex + 2}`}}>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <div
                                                className={cn("absolute h-3/5 top-1/2 -translate-y-1/2 rounded-md transition-all cursor-pointer", statusColors[task.status])}
                                                style={{
                                                    gridColumnStart: offset + 1,
                                                    gridColumnEnd: offset + duration + 1,
                                                    left: `calc(${(100 / totalDays) * (offset - 1)}%)`,
                                                    width: `calc(${(100 / totalDays) * duration}%)`,
                                                }}
                                            />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p className="font-bold">{task.name}</p>
                                            <p>Assignee: {task.assignee}</p>
                                            <p>Status: {task.status}</p>
                                            <p>Duration: {format(task.startDate, 'MMM d')} - {format(task.endDate, 'MMM d')}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </TooltipProvider>
    );
}

"use client";

import * as React from "react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  handleTextUpdateAnalysis,
  handleDelayPrediction,
} from "@/app/actions";
import type { TextAnalysisState, DelayPredictionState } from "@/app/actions";
import type { Task } from "@/lib/data";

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
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Sparkles,
  Loader,
  TriangleAlert,
  Info,
  BadgeCent,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

const initialTextState: TextAnalysisState = {};
const initialPredictionState: DelayPredictionState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <Loader className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Sparkles className="mr-2 h-4 w-4" />
      )}
      Analyze Update
    </Button>
  );
}

export default function AiInsights({ tasks }: { tasks: Task[] }) {
  const [textState, formAction] = useActionState(
    handleTextUpdateAnalysis,
    initialTextState
  );
  const [predictionState, setPredictionState] =
    React.useState<DelayPredictionState>(initialPredictionState);
  const [isPredicting, setIsPredicting] = React.useState(false);

  const onPredict = async () => {
    setIsPredicting(true);
    const result = await handleDelayPrediction(tasks);
    setPredictionState(result);
    setIsPredicting(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Sparkles className="text-accent" />
          AI-Powered Insights
        </CardTitle>
        <CardDescription>
          Leverage generative AI to identify risks and predict delays.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="text-update">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="text-update">Text Update Analysis</TabsTrigger>
            <TabsTrigger value="delay-prediction">Delay Prediction</TabsTrigger>
          </TabsList>
          <TabsContent value="text-update" className="pt-4">
            <div className="grid gap-6 md:grid-cols-2">
              <form action={formAction} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="textUpdate">
                    Enter a text-based progress update
                  </Label>
                  <Textarea
                    id="textUpdate"
                    name="textUpdate"
                    placeholder="e.g., 'The framing delivery is postponed by a week due to supplier issues, but we've rescheduled the roofing team to minimize overall project impact.'"
                    rows={5}
                  />
                  {textState.error && (
                    <p className="text-sm text-destructive">{textState.error}</p>
                  )}
                </div>
                <SubmitButton />
              </form>
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Analysis Result</h3>
                <div className="rounded-lg border bg-muted/50 p-4 min-h-[150px]">
                  {textState.summary ? (
                    <div className="space-y-4">
                      <p className="text-sm">{textState.summary}</p>
                      <div className="flex gap-2 flex-wrap">
                        {textState.potentialDelays && (
                          <Badge variant="destructive">
                            <TriangleAlert className="mr-1 h-3 w-3" />
                            Potential Delay
                          </Badge>
                        )}
                        {textState.costOverruns && (
                          <Badge variant="destructive">
                            <BadgeCent className="mr-1 h-3 w-3" />
                            Cost Overrun Risk
                          </Badge>
                        )}
                        {!textState.potentialDelays && !textState.costOverruns && (
                           <Badge variant="secondary" className="border-green-500/50">On Track</Badge>
                        )}
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Your analysis will appear here.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="delay-prediction" className="pt-4 space-y-4">
            <div>
              <Button onClick={onPredict} disabled={isPredicting}>
                {isPredicting ? (
                  <Loader className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Predict Potential Delays
              </Button>
            </div>
            <div className="space-y-4">
              {isPredicting && (
                <div className="space-y-4">
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-10 w-full" />
                </div>
              )}
              {predictionState.error && (
                <Alert variant="destructive">
                  <TriangleAlert className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{predictionState.error}</AlertDescription>
                </Alert>
              )}
              {predictionState.predictedDelays && (
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertTitle className="flex items-center justify-between">
                    Prediction Analysis
                    <Badge variant="outline" className="border-accent text-accent">Confidence: {Math.round((predictionState.confidenceLevel || 0) * 100)}%</Badge>
                  </AlertTitle>
                  <AlertDescription className="mt-2 space-y-4">
                    <div>
                        <h4 className="font-semibold mb-1">Potential Delays</h4>
                        <p>{predictionState.predictedDelays}</p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-1">Recommendations</h4>
                        <p>{predictionState.recommendations}</p>
                    </div>
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

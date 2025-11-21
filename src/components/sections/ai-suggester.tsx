"use client";

import React from "react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Sparkles, Wand2 } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { handleImproveContent, type FormState } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";

const initialState: FormState = {
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Analyzing..." : "Improve My Writing"}
      <Wand2 className="ml-2 h-5 w-5" />
    </Button>
  );
}

export function AiSuggester() {
  const [state, formAction] = useActionState(handleImproveContent, initialState);
  const { toast } = useToast();
  const formRef = React.useRef<HTMLFormElement>(null);

  React.useEffect(() => {
    if (state.message && state.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <SectionWrapper id="ai-suggester" title="AI Content Suggester" icon={Sparkles} className="bg-secondary">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline">Improve Your Professional Summary</CardTitle>
          <CardDescription>
            Paste your professional summary below and let our AI provide suggestions to enhance its style, clarity, and impact.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form ref={formRef} action={formAction} className="grid gap-6">
            <Textarea
              name="content"
              placeholder="e.g., I am a software developer with 10 years of experience..."
              rows={6}
              required
              minLength={10}
            />
            <div className="flex justify-end">
              <SubmitButton />
            </div>
          </form>

          {state.improvedContent && (
            <div className="mt-6">
              <h3 className="font-headline text-lg font-semibold mb-2">Suggested Improvement:</h3>
              <div className="rounded-md border bg-background p-4 text-sm whitespace-pre-wrap">
                {state.improvedContent}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </SectionWrapper>
  );
}

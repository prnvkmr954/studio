"use server";

import { improveWritingStyle, type ImproveWritingStyleInput } from "@/ai/flows/improve-writing-style";
import { z } from "zod";

const improveContentSchema = z.object({
  content: z.string().min(10, "Please enter at least 10 characters."),
});

export type FormState = {
  message: string;
  improvedContent?: string;
  error?: boolean;
};

export async function handleImproveContent(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    const validatedFields = improveContentSchema.safeParse({
      content: formData.get("content"),
    });

    if (!validatedFields.success) {
      return {
        message: "Validation failed. Please check your input.",
        error: true,
      };
    }
    
    const input: ImproveWritingStyleInput = {
      content: validatedFields.data.content,
    };
    
    const result = await improveWritingStyle(input);
    
    if (result && result.improvedContent) {
        return {
            message: "Content improved successfully!",
            improvedContent: result.improvedContent,
        };
    } else {
        return {
            message: "AI could not improve the content. Please try again.",
            error: true,
        };
    }

  } catch (error) {
    console.error(error);
    return {
      message: "An unexpected error occurred. Please try again later.",
      error: true,
    };
  }
}

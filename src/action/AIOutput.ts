"use server";
import OpenAI from "openai";
import { currentUser } from "@clerk/nextjs/server";

const openai = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY!,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});
export const AIOutput = async (
  sourceCode: string,
  prevState: unknown,
  formData: FormData
) => {
  console.log("action is being called");

  const user = await currentUser();
  if (!user) return { success: false, message: "User not found" };

  const description = formData.get("description") as string;

  const prompt = `
      ${description ? `Context: ${description}` : ""}
      Review the following code and provide your feedback in JSON format:
      ${sourceCode}


      Strictly respond in JSON and don't mention anything besides it that includes the name of the language..:
      {
        "review": "...",
        "code": "... (if any)"
      }`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gemini-2.0-flash",
      messages: [{ role: "user", content: prompt }],
    });

    let data = completion.choices[0].message.content?.trim();
    data = data?.replace(/```json|```/g, "").trim();

    let obj;
    try {
      obj = JSON.parse(data!);
    } catch {
      console.error("Invalid JSON:", data);
      return { success: false, message: "Invalid JSON from AI", raw: data };
    }

    // console.log(obj.review);
    // console.log("***********************************************");
    // console.log(obj.code);

    return {
      success: true,
      message: "AI has given the output",
      review: obj.review,
      code: obj.code || null,
    };
  } catch (error) {
    console.error("Error:", error);
    return {
      success: false,
      message: "An error occurred while parsing AI response",
    };
  }
};

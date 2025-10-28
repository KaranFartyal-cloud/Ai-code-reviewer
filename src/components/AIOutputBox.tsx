"use client";

import { useEffect, useState } from "react";
import { Textarea } from "./ui/textarea";
import { useFormStatus } from "react-dom";
import { Skeleton } from "@/components/ui/skeleton";

type AIOutputBoxProps = {
  code: any;
  review: any;
};

const AIOutputBox: React.FC<AIOutputBoxProps> = ({ code, review }) => {
  const [reviewText, setReviewText] = useState("AI review will be shown here");
  const [aiCode, setAiCode] = useState("AI code will be shown here (if any)");
  const { pending } = useFormStatus();
  console.log(code);
  console.log("****************");
  console.log(review);

  useEffect(() => {
    setReviewText(review);
  }, [review]);

  useEffect(() => {
    setAiCode(code);
  }, [code]);

  return (
    <div className="mt-3 w-[35vw]">
      {pending ? (
        <>
          <Skeleton className="h-[20px] w-[100px] rounded-full" />
        </>
      ) : (
        <>
          <Textarea
            value={reviewText}
            readOnly
            className="text-gray-400 h-[500px]"
          />
        </>
      )}

      {pending ? (
        <>
          <Skeleton className="h-[20px] w-[100px] rounded-full" />
        </>
      ) : (
        <>
          {" "}
          <div className="bg-gray-300 my-4">
            <pre className="p-7 h-[600px]">
              <code>{aiCode}</code>
            </pre>
          </div>
        </>
      )}
    </div>
  );
};

export default AIOutputBox;

"use client";

import React, { useState } from "react";
import type { IStandaloneCodeEditor } from "@/app/playGround/page";
import { Button } from "./ui/button";
import { executeCode } from "@/lib/api";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  language: string;
  editor: React.RefObject<IStandaloneCodeEditor | null>;
};

const OutputBox: React.FC<Props> = ({ language, editor }) => {
  const [loading, setLoading] = useState(false);
  const [textareaValue, setTextareaValue] = useState(
    "The output will be displayed here."
  );
  const [error, setError] = useState(false);
  const handleRun = async () => {
    const sourceCode = editor.current?.getValue();
    if (!sourceCode) {
      return;
    }

    try {
      setLoading(true);
      const data = await executeCode(language, sourceCode);
      console.log(data);
      if (data.run.stderr !== "") {
        setError(true);
        setTextareaValue(data.run.stderr);
      } else {
        setError(false);
        setTextareaValue(data.run.output);
      }

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div className="my-3">
      <div className="my-3">
        {loading ? (
          <>
            <Button className="bg-blue-500 border-none" size={"lg"} disabled>
              <Spinner />
              Running Code
            </Button>
          </>
        ) : (
          <>
            <Button
              className="bg-blue-500 border-none"
              size={"lg"}
              onClick={handleRun}
            >
              Run Code
            </Button>
          </>
        )}
      </div>

      <Textarea
        className={
          error
            ? "text-red-500 h-[400px] w-[60vw]"
            : " text-white h-[400px] w-[60vw]"
        }
        value={textareaValue}
        spellCheck={false}
        readOnly
      />
    </div>
  );
};

export default OutputBox;

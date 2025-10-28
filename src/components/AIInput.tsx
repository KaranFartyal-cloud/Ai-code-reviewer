"use client";

import React, { ChangeEvent, useEffect, useState } from "react";
import { Input } from "./ui/input";
import { AIOutput } from "@/action/AIOutput";
import { IStandaloneCodeEditor } from "@/app/playGround/page";
import { SubmitButton } from "./SubmitButton";

import AIOutputBox from "./AIOutputBox";
import { useFormStatus } from "react-dom";

type InitialState = { message: string; success: boolean; data?: any };
const initialState: InitialState = { message: "", success: false };

type Props = { editor: React.RefObject<IStandaloneCodeEditor | null> };

const AIInput: React.FC<Props> = ({ editor }) => {
  const [description, setDescription] = useState("");
  const sourceCode = editor.current?.getValue() || "";
  

  const boundAction = AIOutput.bind(null, sourceCode);

  const [state, formAction] = React.useActionState(boundAction, initialState);

  useEffect(() => {
    setDescription("");
    // console.log(state?.data);
    // console.log(state?.message);
  }, [state]);

  const changeEventHandler = (e: ChangeEvent<HTMLInputElement>) => {
    setDescription(e.target.value);
  };

  return (
    <>
      <div className="mt-20 ml-5">
        <form action={formAction} className="mr-10 flex gap-3">
          <Input
            className="w-[30vw] text-white"
            id="description"
            name="description"
            value={description}
            onChange={changeEventHandler}
            type="text"
            placeholder="Ask AI to review your code.."
            required
          />
          <SubmitButton />
        </form>

        <AIOutputBox code={state?.code} review={state?.review} />
      </div>
    </>
  );
};

export default AIInput;

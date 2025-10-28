"use client";

import { useFormStatus } from "react-dom";
import { Button } from "./ui/button"; 
import { Spinner } from "./ui/spinner"; 
export const SubmitButton = () => {
  const { pending } = useFormStatus();
  return (
    <>
      {pending ? (
        <Button
          disabled
          variant="outline"
          className="bg-gradient-to-r from-blue-500 to-purple-500 text-white"
        >
          <Spinner />
          loading
        </Button>
      ) : (
        <Button
          type="submit"
          variant="outline"
          className="bg-gradient-to-r from-blue-500 to-purple-500 text-white"
        >
          Help AI
        </Button>
      )}
    </>
  );
};

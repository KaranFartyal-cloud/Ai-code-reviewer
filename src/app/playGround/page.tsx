"use client";
import React, { useEffect, useRef, useState } from "react";
import Editor from "@monaco-editor/react";
import LanguageSelector from "@/components/LanguageSelector";
import type { OnMount } from "@monaco-editor/react";
import { CODE_SNIPPETS } from "@/constants";
import OutputBox from "@/components/OutputBox";
import AIInput from "@/components/AIInput";

export type IStandaloneCodeEditor = Parameters<OnMount>[0];

const CodeEditor = () => {
  const [value, setValue] = useState<string>("");
  const [language, setLanguage] = useState("javascript");
  const editorRef = useRef<IStandaloneCodeEditor | null>(null);

  const onMount = (editor: IStandaloneCodeEditor) => {
    editorRef.current = editor;
    editor.focus();
  };

  const onSelect = (language: string) => {
    setLanguage(language);
    setValue(CODE_SNIPPETS[language]);
  };

  useEffect(() => {
    setValue(CODE_SNIPPETS[language]);
  }, []);

  return (
    <div className="px-3 flex">
      <div className="flex flex-col ">
        <LanguageSelector language={language} onSelect={onSelect} />
        <Editor
          height="60vh"
          width="60vw"
          language={language}
          value={value}
          defaultValue="//write some code"
          theme="vs-dark"
          onChange={(val) => setValue(val || "")}
          onMount={onMount}
        />
        <OutputBox language={language} editor={editorRef} />
      </div>
      <AIInput editor={editorRef} />
    </div>
  );
};

export default CodeEditor;

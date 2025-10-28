"use client";
import React from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LANGUAGE_VERSIONS } from "@/constants";

const languages = Object.entries(LANGUAGE_VERSIONS);

type Props = {
  language: string;
  onSelect: (language: string) => void;
};

const LanguageSelector: React.FC<Props> = ({ language, onSelect }) => {
  return (
    <div className="my-6">
      <Select value={language} onValueChange={onSelect}>
        <SelectTrigger className="w-[180px] text-white">
          <SelectValue placeholder="Select a language" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup className="bg-black">
            <SelectLabel>Languages</SelectLabel>

            {languages.map(([lang, version]) => (
              <SelectItem
                className={
                  lang === language
                    ? "bg-[#333533] text-white hover:bg-blue-400"
                    : "bg-black-400 text-white hover:bg-blue-400"
                }
                key={lang}
                value={lang}
              >
                {lang} &nbsp;
                <span className="text-sm text-gray-400">({version})</span>
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};

export default LanguageSelector;

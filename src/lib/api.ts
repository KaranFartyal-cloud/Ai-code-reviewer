import { LANGUAGE_VERSIONS } from "@/constants";
import axios from "axios";

export const executeCode = async (language: string, sourceCode: string) => {
  const version = LANGUAGE_VERSIONS[language];
  try {
    const { data } = await axios.post(
      "https://emkc.org/api/v2/piston/execute",
      {
        language: language,
        version: version,
        files: [
          {
            name: "my_cool_code.js",
            content: sourceCode,
          },
        ],
      }
    );

    return data;
  } catch (error) {
    console.log("error");
  }
};

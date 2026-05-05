import { Box } from "@chakra-ui/react";
import { Editor } from "@monaco-editor/react";
import LanguageSelector from "./LanguageSelector";
import * as monaco from "monaco-editor";

interface Props{
  language : string,
  snippet: string,
  handleSubmit : (e : string) => void;
  onMount : (e:monaco.editor.IStandaloneCodeEditor) => void
};
const CodeEditor = ({onMount,language,snippet,handleSubmit} : Props) => {
  
  return (
    <Box w={"100%"} h={"100%"}>
      <LanguageSelector language={language} handleSelect={e => handleSubmit(e)} />
      <Editor
        height={"100%"}
        theme="vs-dark"
        defaultLanguage={language}
        defaultValue={snippet}
        value={snippet}
        onMount={onMount}
      />
    </Box>
  );
};

export default CodeEditor;

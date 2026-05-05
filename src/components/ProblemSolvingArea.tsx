import { Center, Splitter } from "@chakra-ui/react";
import CodeEditor from "./CodeEditor";
import QuestionDetailPage from "./QuestionDetailPage";
import Output from "./Output";
import { useRef, useState } from "react";
import languages_arr from "../data/languages";
import codeSnippet from "../data/CodeSnippet";
import * as monaco from "monaco-editor";
import { executeCode } from "../Api";
import Questions from "../data/Questions";
import { toaster } from "./ui/toaster";
import { useParams } from "react-router";

const ProblemSolvingArea = () => {
  const {id} = useParams();
  const idx = id == undefined ? 0 : parseInt(id);
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);
  const [language, setLanguage] = useState<string>("cpp");
  const [snippet, setSnippet] = useState(codeSnippet[3]);
  const [output, setOutput] = useState<any[]>([]);
  const inputs = Questions[idx].visibleTestcases;

  const handleEditorDidMount = (
    editor: monaco.editor.IStandaloneCodeEditor,
  ) => {
    editorRef.current = editor;
  };

  const showToast = () => {
    toaster.create({
      description: "Submitted!",
      type: "success",
      duration:1000,
    });
  };

  const runAllTestCases = async () => {
    showToast();
    const code = editorRef.current?.getValue();
    if (code) {
      try {
        const promises = inputs.map((test) =>
          executeCode(language, code, test.input),
        );
        const responses = await Promise.all(promises);
        const outputResults = responses.map((res) => res.output);
        setOutput(outputResults);
      } catch (error) {
        console.log(error)
      }
    }
  };

  const handleSelect = (e: string) => {
    const idx = languages_arr.findIndex((item) => item.value === e);
    setSnippet(codeSnippet[idx]);
    setLanguage(e);
  };

  return (
    <Splitter.Root
      maxH={"95vh"}
      defaultSize={[35, 65]}
      panels={[
        { id: "a", minSize: 30 },
        { id: "b", minSize: 40 },
      ]}
      borderWidth="1px"
    >
      <Splitter.Panel id="a">
        <Center boxSize="full">
          <QuestionDetailPage idx={idx} />
        </Center>
      </Splitter.Panel>
      <Splitter.ResizeTrigger id="a:b" aria-label="Resize" />

      <Splitter.Panel id="b">
        <Splitter.Root
          defaultSize={[65, 35]}
          panels={[
            { id: "b1", minSize: 50 },
            { id: "b2", minSize: 30, maxSize: 45 },
          ]}
          orientation="vertical"
          minH="80"
        >
          <Splitter.Panel id="b1">
            <Center boxSize="full" textStyle="2xl">
              <CodeEditor
                onMount={handleEditorDidMount}
                handleSubmit={handleSelect}
                language={language}
                snippet={snippet}
              />
            </Center>
          </Splitter.Panel>

          <Splitter.ResizeTrigger
            id="b1:b2"
            aria-label="Resize nested panels"
          />

          <Splitter.Panel id="b2">
            <Center textStyle="2xl">
              <Output handleClick={runAllTestCases} output={output} idx={idx} />
            </Center>
          </Splitter.Panel>
        </Splitter.Root>
      </Splitter.Panel>
    </Splitter.Root>
  );
};

export default ProblemSolvingArea;

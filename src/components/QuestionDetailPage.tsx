import { ScrollArea, Heading, Text } from "@chakra-ui/react";
import React, { Fragment } from "react";
import questions from "../data/Questions";

interface Props{
  idx : number;
}
const QuestionDetailPage = ({idx} : Props) => {
  const data = questions[idx];

  return (
    <ScrollArea.Root
      h="90vh"
      fontWeight={"450"}
      w="dvw"
      p="2"
    >
      <ScrollArea.Viewport>
        <ScrollArea.Content >
          {/* title description */}
          <Heading mb={2} size={"3xl"}>
            {data.title}
          </Heading>
          <Text textStyle={"m"} mb={5}>
            {data.description.split("\n").map((line, index) => (
              <React.Fragment key={index}>
                {line}
                <br />
              </React.Fragment>
            ))}
          </Text>

          {/* input detail  */}
          <Heading mb={2} size={"xl"}>
            Input
          </Heading>
          <Text textStyle={"m"} mb={5}>
            {data.input}
          </Text>

          {/* output detail */}
          <Heading mb={2} size={"xl"}>
            Output
          </Heading>
          <Text textStyle={"m"} mb={5}>
            {data.output}
          </Text>

          {/* Constraints */}
          <Heading mb={2} size={"xl"}>
            Constraints
          </Heading>
          <Text textStyle={"m"} mb={5}>
            {data.constraints}
          </Text>

          {/*Example and input */}
          <Heading mb={2} textStyle={"1xl"}>
            Example
          </Heading>
          {data.visibleTestcases.map((testcase,index) => (
            <Fragment key={index}>
              <Text fontWeight={"bold"}>Input:</Text>
              <pre>{testcase.input}</pre>
              <Text>Output:</Text>
              <pre>{testcase.output}</pre>
            </ Fragment>
          ))}
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="vertical" />
      <ScrollArea.Corner bg="bg" />
    </ScrollArea.Root>
  );
};

export default QuestionDetailPage;

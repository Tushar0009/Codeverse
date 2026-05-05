import {
  Box,
  Button, Splitter
} from "@chakra-ui/react";
import OutputPannel from "./OutputPannel";
import Questions from "../data/Questions";
import UserOutput from "./UserOutput";

interface Props {
  handleClick: () => void;
  output : string[],
  idx: number
}
const Output = ({ handleClick , output ,idx}: Props) => {
  return (
    <Box w={"100%"}>
      <Button
        onClick={handleClick}
        m={2}
        colorPalette={"green"}
        variant="outline"
      >
        Run Code
      </Button>
      <Splitter.Root
        minH={"30vh"}
        fontWeight={"450"}
        
        panels={[
          { id: "a", minSize: 15 },
          { id: "b", minSize: 20 },
          { id: "c", minSize: 20 },
        ]}
        borderWidth="1px"
        defaultSize={[30, 40, 40]}
      >
        <Splitter.Panel id="a">
          <OutputPannel title="Input" arr={Questions[idx].visibleTestcases} />
        </Splitter.Panel>
        <Splitter.ResizeTrigger id="a:b" aria-label="Resize" />
        <Splitter.Panel id="b">
          <OutputPannel title="Correct output" arr={Questions[idx].visibleTestcases} />
        </Splitter.Panel>
        <Splitter.ResizeTrigger id="b:c" aria-label="Resize" />
        <Splitter.Panel id="c">
          <UserOutput outputs={output} idx={idx}/>
        </Splitter.Panel>
      </Splitter.Root>
    </Box>
  );
};

export default Output;

import {
  ScrollArea,
  Stack,
  Text,
  Badge,
  Separator,
} from "@chakra-ui/react";
import TestCases from "../interfaces/TestCaes";

interface Props {
  title: string;
  arr: TestCases[];
}
const OutputPannel = ({ title, arr }: Props) => {
  const type = title == "Input" ? true : false;
  return (
    <Stack gap="2">
      <Badge size="lg">{title}</Badge>
      <ScrollArea.Root pl={3} height="8rem">
        <ScrollArea.Viewport>
          <ScrollArea.Content paddingEnd="3" textStyle="sm">
              {arr.map((e, index) => (
                <Stack mb={1} key={index} textStyle={"sm"}>
                  <Text>{type ? e.input : e.output} </Text>
                  <Separator color={"white"} />
                </Stack>
              ))}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar />
      </ScrollArea.Root>
    </Stack>
  );
};

export default OutputPannel;

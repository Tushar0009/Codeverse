import { Badge, ScrollArea, Separator, Stack, Text } from "@chakra-ui/react";
import React from "react";

interface Props {
  outputs: string[];
  idx: number;
}
const UserOutput = ({ outputs, idx }: Props) => {
  return (
    <Stack gap="2">
      <Badge size="lg">User output</Badge>
      <ScrollArea.Root pl={3} height="8rem">
        <ScrollArea.Viewport>
          <ScrollArea.Content paddingEnd="3" textStyle="sm">
            {outputs.map((e, index) => (
              <Stack mb={1} key={index} textStyle={"sm"}>
                {e.startsWith("jdoodle.cpp:") ? <Text color={"red"}>{e} </Text>: <Text >{e} </Text>}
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

export default UserOutput;

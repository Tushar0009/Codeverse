import { Heading, Stack, Box, Link, Table } from "@chakra-ui/react";
import { LuExternalLink } from "react-icons/lu";
import QuestionCard from "./QuestionCard";

const HomePage = () => {
  return (
    
      <Stack gap={10} width={"80%"} justifyContent={"left"}>
        <Heading mt={5} fontWeight={"700"} size={"3xl"}>
          CodeVerse Problem Set
        </Heading>
        <Box>
          <Heading fontWeight={"600"} textStyle={"2xl"}>
            Learning Material
          </Heading>
          <Box mt={2} gap={2} divideY="2px">
            <Box>
              <Link target="_blank" href="https://cses.fi/problemset/">
                <LuExternalLink /> CSES Problem Set
              </Link>
            </Box>
            <Box>
              <Link target="_blank" href="https://usaco.guide/">
                <LuExternalLink /> USACO Guide
              </Link>
            </Box>
            <Box>
              <Link target="_blank" href="https://leetcode.com/">
                <LuExternalLink /> Leetcode
              </Link>
            </Box>
            <Box></Box>
          </Box>
        </Box>
        <Box>
          <Heading fontWeight={"bold"} textStyle={"3xl"}>
            Introductory Problems
          </Heading>
        </Box>
        <Box mb={10}>
          <Table.Root fontWeight={"500"} fontSize={"16px"} size="lg" striped>
            <QuestionCard />
          </Table.Root>
        </Box>
      </Stack>
    
  );
};

export default HomePage;

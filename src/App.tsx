import { VStack } from "@chakra-ui/react";
import HomePage from "./components/HomePage";
import NavBar from "./components/NavBar";

function App() {
  return (
    <VStack divideY="2px" h={"100vh"} gap={0} p={0}>
      <NavBar />
      <HomePage />
    </VStack>
  );
}

export default App;

import { VStack } from "@chakra-ui/react";
import { Outlet } from "react-router";
import NavBar from "./NavBar";

const Layout = () => {
  return (
    <VStack divideY="2px" h={"100vh"} gap={0} p={0}>
      <NavBar />
      <Outlet />
    </VStack>
  );
};

export default Layout;

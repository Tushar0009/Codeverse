import { HStack, Image, Text } from "@chakra-ui/react";
import logo from "../assets/temp.png";
import ModeChange from "./ModeChange";
import { NavLink } from "react-router";

const NavBar = () => {
  return (
    <HStack  w={"80%"} justifyContent={"space-between"} p={2}>
      <NavLink to={"/"}>
        <Image
          overflow={"hidden"}
          height={"50px"}
          src={logo}
          cursor={"pointer"}
          objectFit={"cover"}
        ></Image>
      </NavLink>
      <Text cursor={"not-allowed"} fontWeight={"medium"} textStyle={"lg"}>
        CodeVerse
      </Text>
      <ModeChange />
    </HStack>
  );
};

export default NavBar;

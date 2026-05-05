import { ClientOnly, IconButton, Skeleton } from "@chakra-ui/react";

import { LuMoon, LuSun } from "react-icons/lu";
import { useColorMode } from "./ui/color-mode";

const ModeChange = () => {
  const { toggleColorMode, colorMode } = useColorMode();
  return (
      <IconButton onClick={toggleColorMode} variant="plain" size="lg">
        {colorMode === "light" ? <LuSun /> : <LuMoon />}
      </IconButton>

  );
};

export default ModeChange;

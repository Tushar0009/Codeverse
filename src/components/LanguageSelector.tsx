import { Menu, Button, Text, Box, MenuItem, Portal } from "@chakra-ui/react";
import languages_arr from "../data/languages";

interface Props {
  language: string;
  handleSelect: (e: string) => void;
}
const LanguageSelector = ({ language, handleSelect }: Props) => {
  return (
    <Menu.Root >
      <Menu.Trigger asChild>
        <Button variant="outline" border={'none'}  size="sm">
          {languages_arr.find((item) => item.value == language)?.name}
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            {languages_arr.map((lang, index) => (
              <MenuItem
                onClick={() => handleSelect(lang.value)}
                value={lang.value}
                key={index}
              >
                <Text>{lang.name}</Text>
              </MenuItem>
            ))}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
};

export default LanguageSelector;

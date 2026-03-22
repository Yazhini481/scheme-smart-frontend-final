import { useContext } from "react";
import { Box, Button, Flex, Text } from "@chakra-ui/react";
import { LanguageContext } from "../context/LanguageContext";
import { useNavigate } from "react-router-dom";

function Navbar() {

  const { language, toggleLanguage } = useContext(LanguageContext);
  const navigate = useNavigate();

  return (
    <Flex
      bg="gray.100"
      color="black"
      p={4}
      justify="space-between"
      align="center"
      boxShadow="sm"
    >

      <Box>

        <Text
          fontFamily="Rubik, sans-serif"
          fontSize="34px"
          fontWeight="800"
          bgGradient="linear(to-r, blue.600, pink.600)"
          bgClip="text"
          letterSpacing="1px"
          cursor="pointer"
          onClick={() => navigate("/")}
        >
          SchemeSmart
        </Text>

        <Text
          fontSize="12px"
          color="gray.500"
          letterSpacing="1px"
        >
          Smart Government Scheme Finder
        </Text>

      </Box>

      <Flex gap={3}>

        {/* Compare Button */}
        <Button
          colorScheme="teal"
          variant="ghost"
          onClick={() => navigate("/Compare")}
        >
          {language === "en" ? "Compare" : "ஒப்பிடு"}
        </Button>

        <Button
          colorScheme="purple"
          variant="ghost"
          onClick={() => navigate("/bookmarks")}
        >
          {language === "en" ? "Bookmarks" : "புக் மார்க்ஸ்"}
        </Button>

        <Button onClick={toggleLanguage}>
          {language === "en" ? "தமிழ்" : "English"}
        </Button>

      </Flex>

    </Flex>
  );
}

export default Navbar;
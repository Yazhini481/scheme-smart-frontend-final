import { Box, Text, Grid, Button } from "@chakra-ui/react";
import { useEffect, useState, useContext } from "react";
import Navbar from "../components/Navbar";
import { LanguageContext } from "../context/LanguageContext";

function Compare() {

  const [schemes, setSchemes] = useState([]);
  const { language } = useContext(LanguageContext);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("compareSchemes")) || [];
    setSchemes(saved);
  }, []);

  // ✅ Clear comparison function
  const clearComparison = () => {
    localStorage.removeItem("compareSchemes");
    setSchemes([]);
  };

  if (schemes.length < 2) {
    return (
      <Box bg="gray.50" minH="100vh">
        <Navbar />

        <Box p={10}>
          <Text fontSize="24px" fontWeight="bold" color="purple.600">
            {language === "en"
              ? "Select 2 schemes to compare"
              : "ஒப்பிட 2 திட்டங்களை தேர்வு செய்யவும்"}
          </Text>
        </Box>
      </Box>
    );
  }

  const scheme1 = schemes[0];
  const scheme2 = schemes[1];

  return (
    <Box bg="gray.50" minH="100vh">

      <Navbar />

      <Box p={10}>

        <Text
          fontSize="32px"
          fontWeight="bold"
          mb={8}
          textAlign="center"
          bgGradient="linear(to-r, purple.500, pink.500)"
          bgClip="text"
        >
          {language === "en"
            ? "Scheme Comparison"
            : "திட்ட ஒப்பீடு"}
        </Text>

        {/* ✅ Clear Comparison Button */}
        <Button
          colorScheme="red"
          mb={6}
          onClick={clearComparison}
        >
          {language === "en" ? "Clear Comparison" : "ஒப்பீட்டை நீக்கு"}
        </Button>

        <Grid
          templateColumns="1fr 1fr 1fr"
          gap={4}
          bg="white"
          p={6}
          borderRadius="12px"
          boxShadow="lg"
        >

          {/* Header Row */}

          <Text fontWeight="bold"></Text>

          <Text fontWeight="bold" textAlign="center">
            {language === "en"
              ? scheme1.scheme_name
              : scheme1.scheme_name_tamil}
          </Text>

          <Text fontWeight="bold" textAlign="center">
            {language === "en"
              ? scheme2.scheme_name
              : scheme2.scheme_name_tamil}
          </Text>

          {/* Category */}

          <Text fontWeight="bold">
            {language === "en" ? "Category" : "வகை"}
          </Text>

          <Text>{scheme1.category}</Text>
          <Text>{scheme2.category}</Text>

          {/* Description */}

          <Text fontWeight="bold">
            {language === "en" ? "Description" : "விளக்கம்"}
          </Text>

          <Text>
            {language === "en"
              ? scheme1.description_en
              : scheme1.description_ta}
          </Text>

          <Text>
            {language === "en"
              ? scheme2.description_en
              : scheme2.description_ta}
          </Text>

        </Grid>

      </Box>

    </Box>
  );
}

export default Compare;
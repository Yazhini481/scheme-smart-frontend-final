import { useEffect, useState, useContext } from "react";
import { Box, Heading, VStack, Text, Button } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { LanguageContext } from "../context/LanguageContext";

function Bookmarks() {

  const [bookmarks, setBookmarks] = useState([]);
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bookmarkedSchemes")) || [];
    setBookmarks(saved);
  }, []);

  return (
    <Box
      minH="100vh"
      bgGradient="linear(to-br, blue.50, purple.50)"
    >

      <Navbar />

      <Box p={8}>

        <Heading
          mb={8}
          textAlign="center"
          fontSize="3xl"
          bgGradient="linear(to-r, purple.500, pink.500)"
          bgClip="text"
          fontWeight="bold"
        >
          {language === "en" ? "Bookmarked Schemes" : "பதிவுசெய்யப்பட்ட திட்டங்கள்"}
        </Heading>

        {bookmarks.length === 0 ? (
          <Text textAlign="center" color="gray.500">
            {language === "en"
              ? "No bookmarked schemes yet."
              : "இன்னும் திட்டங்கள் சேமிக்கப்படவில்லை"}
          </Text>
        ) : (
          <VStack spacing={5} maxW="800px" mx="auto">

            {bookmarks.map((scheme) => (
              <Box
                key={scheme.scheme_id}
                p={5}
                borderWidth="1px"
                borderRadius="lg"
                w="full"
                bg="white"
                shadow="sm"
                _hover={{ shadow: "md", transform: "scale(1.02)", transition: "0.3s" }}
              >

                {/* ✅ FIX HERE */}
                <Heading fontSize="xl">
                  {language === "en"
                    ? scheme.scheme_name
                    : (scheme.scheme_name_tamil || scheme.scheme_name)}
                </Heading>

                {/* ✅ FIX HERE */}
                <Text mt={2} color="gray.600">
                  {language === "en"
                    ? scheme.description_en
                    : (scheme.description_ta || scheme.description_en)}
                </Text>

                <Button
                  mt={3}
                  colorScheme="purple"
                  onClick={() => navigate(`/scheme/${scheme.scheme_id}`)}
                >
                  {language === "en" ? "View Details" : "விபரங்களைப் பார்க்க"}
                </Button>

              </Box>
            ))}

          </VStack>
        )}

      </Box>

    </Box>
  );
}

export default Bookmarks;
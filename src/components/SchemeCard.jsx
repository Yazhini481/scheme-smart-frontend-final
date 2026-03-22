import { Box, Text, Button, Badge, IconButton } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { AiOutlineStar, AiFillStar } from "react-icons/ai";

function SchemeCard({ scheme }) {

  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  const name =
    language === "en"
      ? scheme.scheme_name
      : scheme.scheme_name_tamil;

  const description =
    language === "en"
      ? scheme.description_en
      : scheme.description_ta;

  /* Category color mapping */
  const getBadgeColor = () => {
    switch (scheme.category) {
      case "Women Welfare":
        return "pink";
      case "Education":
        return "blue";
      case "Agriculture":
        return "green";
      case "Health":
        return "red";
      case "Skill Development":
        return "purple";
      default:
        return "gray";
    }
  };

  // ----- Bookmark Feature -----
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bookmarkedSchemes")) || [];
    const exists = saved.find((s) => s.scheme_id === scheme.scheme_id);
    setBookmarked(!!exists);
  }, [scheme.scheme_id]);

  const toggleBookmark = () => {
    let saved = JSON.parse(localStorage.getItem("bookmarkedSchemes")) || [];

    const exists = saved.find((s) => s.scheme_id === scheme.scheme_id);

    if (exists) {
      saved = saved.filter((s) => s.scheme_id !== scheme.scheme_id);
      setBookmarked(false);
    } else {
      saved.push(scheme);
      setBookmarked(true);
    }

    localStorage.setItem("bookmarkedSchemes", JSON.stringify(saved));
  };
  // -----------------------------

  // ----- Compare Feature -----
  const addToCompare = () => {

    let compare = JSON.parse(localStorage.getItem("compareSchemes")) || [];

    const exists = compare.find(s => s.scheme_id === scheme.scheme_id);

    if (exists) {
      alert("Scheme already added for comparison");
      return;
    }

    if (compare.length >= 2) {
      alert("You can compare only 2 schemes");
      return;
    }

    compare.push(scheme);

    localStorage.setItem("compareSchemes", JSON.stringify(compare));

    alert("Scheme added for comparison");
  };
  // -----------------------------

  return (

    <Box
      borderRadius="12px"
      p={5}
      bg="white"
      boxShadow="md"
      transition="0.3s"
      _hover={{
        transform: "translateY(-6px)",
        boxShadow: "xl"
      }}
      position="relative"
    >

      <Badge
        colorScheme={getBadgeColor()}
        mb={3}
      >
        {scheme.category}
      </Badge>

      <Text
        fontSize="18px"
        fontWeight="bold"
        mb={2}
      >
        {name}
      </Text>

      <Text
        fontSize="14px"
        color="gray.600"
        mb={4}
        noOfLines={2}
      >
        {description}
      </Text>

      <Button
        colorScheme="purple"
        width="100%"
        onClick={() => navigate(`/scheme/${scheme.scheme_id}`)}
      >
        {language === "en" ? "View Details" : "மேலும் காண்க"}
      </Button>

      {/* Compare Button */}
      <Button
        mt={2}
        colorScheme="teal"
        width="100%"
        onClick={addToCompare}
      >
        {language === "en" ? "Compare" : "ஒப்பிடு"}
      </Button>

      {/* Bookmark Icon */}
      <IconButton
        icon={bookmarked ? <AiFillStar /> : <AiOutlineStar />}
        colorScheme="yellow"
        variant="ghost"
        aria-label="Bookmark Scheme"
        onClick={toggleBookmark}
        position="absolute"
        top="10px"
        right="10px"
      />

    </Box>

  );
}

export default SchemeCard;
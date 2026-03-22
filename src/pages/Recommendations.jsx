import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { IconButton, Box, Text, Heading } from "@chakra-ui/react";
import { AiOutlineStar, AiFillStar } from "react-icons/ai";
import API from "../api"; 

function Recommendations() {
  const location = useLocation();
  const formData = location.state; // contains age, income, occupation, category, etc.

  const [recommendations, setRecommendations] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    // Load bookmarks from localStorage
    const saved = JSON.parse(localStorage.getItem("bookmarks")) || [];
    setBookmarks(saved);
  }, []);

  useEffect(() => {
    if (formData) {
      fetchRecommendations(formData);
    }
  }, [formData]);

  const fetchRecommendations = async (data) => {
  try {
    const response = await API.post("/recommend", data);
    setRecommendations(response.data);
  } catch (error) {
    console.error(error);
  }
};

  // Toggle bookmark for a scheme
  const toggleBookmark = (scheme_id) => {
    let updated = [...bookmarks];
    if (updated.includes(scheme_id)) {
      updated = updated.filter(id => id !== scheme_id);
    } else {
      updated.push(scheme_id);
    }
    setBookmarks(updated);
    localStorage.setItem("bookmarks", JSON.stringify(updated));
  };

  return (
    <div>
      <h1>Recommended Schemes</h1>
      {recommendations.map((scheme) => (
        <Box key={scheme.scheme_id} p={4} borderWidth="1px" borderRadius="md" mb={4} position="relative">
          <Heading fontSize="xl">{scheme.scheme_name}</Heading>
          <Text>Match Score: {scheme.score}%</Text>

          {/* Bookmark Icon */}
          <IconButton
            icon={bookmarks.includes(scheme.scheme_id) ? <AiFillStar /> : <AiOutlineStar />}
            colorScheme="yellow"
            variant="ghost"
            aria-label="Bookmark Scheme"
            onClick={() => toggleBookmark(scheme.scheme_id)}
            position="absolute"
            top="10px"
            right="10px"
          />
        </Box>
      ))}
    </div>
  );
}

export default Recommendations;
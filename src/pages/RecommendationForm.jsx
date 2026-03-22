import { useState, useContext } from "react";
import { Box, VStack, Input, Select, Button, Heading, Text, IconButton } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { LanguageContext } from "../context/LanguageContext";
import { StarIcon } from "@chakra-ui/icons";
import Navbar from "../components/Navbar";  
import API from "../api";  

function RecommendationForm() {
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  // Load user from localStorage to prefill
  const storedUser = JSON.parse(localStorage.getItem("user")) || {};

  const [formData, setFormData] = useState({
    email: storedUser.email || "",
    username: storedUser.username || "",
    age: storedUser.age || "",
    gender: storedUser.gender || "",
    income: "",
    income_category: "",
    occupation: "",
    location: "",
    category: "",
  });

  const [recommendations, setRecommendations] = useState([]);
  const [bookmarks, setBookmarks] = useState({});

  // Handle change in form fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    let income_category = formData.income_category;
    if (name === "income") {
      if (value === "less_than_1L") income_category = "low";
      else if (value === "1L_2L") income_category = "medium";
      else if (value === "2L_5L") income_category = "high";
      else income_category = "";
    }

    setFormData({
      ...formData,
      [name]: value,
      ...(name === "income" ? { income_category } : {}),
    });
  };

  // Handle form submit
  const handleSubmit = async () => {
  try {

    // Save user
    await API.post("/save-user", {
      name: formData.username,
      email: formData.email,
      age: Number(formData.age),
      gender: formData.gender,
      income: formData.income,
      occupation: formData.occupation,
      city: formData.location,
      caste: formData.category,
    });

    // Get recommendations
    const response = await API.post("/recommend", formData);

    const data = response.data;
    setRecommendations(data);

    const initialBookmarks = {};
    data.forEach((scheme) => {
      initialBookmarks[scheme.scheme_id] = false;
    });
    setBookmarks(initialBookmarks);

  } catch (error) {
    console.error("Error fetching recommendations:", error);
  }
};

  // ⭐ Updated bookmark logic
  const toggleBookmark = (scheme) => {

    let saved = JSON.parse(localStorage.getItem("bookmarkedSchemes")) || [];

    const exists = saved.find((s) => s.scheme_id === scheme.scheme_id);

    if (exists) {
      saved = saved.filter((s) => s.scheme_id !== scheme.scheme_id);
    } else {
      saved.push(scheme);
    }

    localStorage.setItem("bookmarkedSchemes", JSON.stringify(saved));

    setBookmarks({
      ...bookmarks,
      [scheme.scheme_id]: !bookmarks[scheme.scheme_id],
    });
  };

  return (
    <Box p={6}>
      <Navbar />

      <Heading mb={6} textAlign="center" fontSize="3xl">
        {language === "en" ? "Personalized Recommendation Form" : "தனிப்பட்ட பரிந்துரை படிவம்"}
      </Heading>

      <VStack spacing={4} maxW="500px" mx="auto">
        <Input
          placeholder={language === "en" ? "Email" : "மின்னஞ்சல்"}
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <Input
          placeholder={language === "en" ? "Username" : "பயனர் பெயர்"}
          name="username"
          value={formData.username}
          onChange={handleChange}
        />

        <Input
          placeholder={language === "en" ? "Age" : "வயது"}
          name="age"
          type="number"
          value={formData.age}
          onChange={handleChange}
        />

        <Select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          placeholder={language === "en" ? "Select Gender" : "பாலினத்தை தேர்ந்தெடுக்கவும்"}
        >
          <option value="male">{language === "en" ? "Male" : "ஆண்"}</option>
          <option value="female">{language === "en" ? "Female" : "பெண்"}</option>
          <option value="other">{language === "en" ? "Other" : "மற்றவை"}</option>
        </Select>

        <Select
          name="income"
          value={formData.income}
          onChange={handleChange}
          placeholder={language === "en" ? "Select Income Range" : "வருமான வரம்பை தேர்வு செய்க"}
        >
          <option value="less_than_1L">{language === "en" ? "Less than 1L" : "1 லட்சத்திற்குக் குறைவானது"}</option>
          <option value="1L_2L">{language === "en" ? "1L - 2L" : "1 லட்சம் - 2 லட்சம்"}</option>
          <option value="2L_5L">{language === "en" ? "2L - 5L" : "2 லட்சம் - 5 லட்சம்"}</option>
          <option value="above_5L">{language === "en" ? "Above 5L" : "5 லட்சம் மேல்"}</option>
        </Select>

        <Input
          placeholder={language === "en" ? "Income Category (auto)" : "வருமான வகை (தானாக)"}
          value={formData.income_category}
          isReadOnly
        />

        <Select
          name="occupation"
          value={formData.occupation}
          onChange={handleChange}
          placeholder={language === "en" ? "Select Occupation" : "தொழிலைத் தேர்ந்தெடுக்கவும்"}
        >
          <option value="student">{language === "en" ? "Student" : "மாணவர்"}</option>
          <option value="farmer">{language === "en" ? "Farmer" : "விவசாய்"}</option>
          <option value="working">{language === "en" ? "Working Professional" : "வேலை செய்யும் தொழிலாளர்"}</option>
          <option value="homemaker">{language === "en" ? "Homemaker" : "வீட்டாளர்"}</option>
          <option value="unemployed">{language === "en" ? "Unemployed" : "வேலை இல்லாதவர்"}</option>
        </Select>

        <Input
          placeholder={language === "en" ? "Location" : "இடம்"}
          name="location"
          value={formData.location}
          onChange={handleChange}
        />

        <Select
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder={language === "en" ? "Select Category" : "வகையைத் தேர்ந்தெடுக்கவும்"}
        >
          <option value="BC">BC</option>
          <option value="MBC">MBC</option>
          <option value="SC">SC</option>
          <option value="ST">ST</option>
          <option value="General">{language === "en" ? "General" : "பொது"}</option>
        </Select>

        <Button colorScheme="purple" width="full" mt={4} onClick={handleSubmit}>
          {language === "en" ? "Get Recommendations" : "பரிந்துரைகளை பெறுக"}
        </Button>
      </VStack>

      {recommendations.length > 0 && (
        <Box mt={10} maxW="800px" mx="auto">
          <Heading fontSize="2xl" mb={4}>
            {language === "en" ? "Recommended Schemes" : "பரிந்துரைக்கப்பட்ட திட்டங்கள்"}
          </Heading>

          <VStack spacing={4}>
            {recommendations.map((scheme) => (
              <Box
                key={scheme.scheme_id}
                p={4}
                borderWidth="1px"
                borderRadius="md"
                w="full"
                shadow="sm"
                _hover={{ shadow: "md", transform: "scale(1.02)", transition: "0.3s" }}
              >
                <Heading fontSize="xl" display="flex" alignItems="center" justifyContent="space-between">
                  <span>{language === "en" ? scheme.scheme_name : scheme.scheme_name_tamil}</span>

                  <IconButton
                    aria-label="Bookmark"
                    icon={<StarIcon />}
                    colorScheme={bookmarks[scheme.scheme_id] ? "yellow" : "gray"}
                    variant="ghost"
                    onClick={() => toggleBookmark(scheme)}
                  />
                </Heading>

                <Text mt={2}>
                  {language === "en" ? scheme.description_en : scheme.description_ta}
                </Text>

                <Text mt={2} fontWeight="bold">
                  {language === "en" ? "Eligibility Score:" : "தகுதி மதிப்பெண்:"} {scheme.score}%
                </Text>

                <Button
                  mt={2}
                  colorScheme="purple"
                  onClick={() => navigate(`/scheme/${scheme.scheme_id}`)}
                >
                  {language === "en" ? "View Details" : "விபரங்களைப் பார்க்க"}
                </Button>
              </Box>
            ))}
          </VStack>
        </Box>
      )}
    </Box>
  );
}

export default RecommendationForm;
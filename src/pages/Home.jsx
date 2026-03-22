import { useEffect, useState, useContext } from "react";
import { Box, Grid, Select, Button, Flex } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import SchemeCard from "../components/SchemeCard";
import { LanguageContext } from "../context/LanguageContext";
import API from "../api";

function Home() {

  const [schemes, setSchemes] = useState([]);
  const [filteredSchemes, setFilteredSchemes] = useState([]);
  const [category, setCategory] = useState("");

  const { language } = useContext(LanguageContext);
  const navigate = useNavigate();

 useEffect(() => {
  API.get("/schemes")
    .then(res => {
      setSchemes(res.data);
      setFilteredSchemes(res.data);
    });
}, []);

  const handleFilter = (value) => {

    setCategory(value);

    if (value === "") {
      setFilteredSchemes(schemes);
    } else {
      const filtered = schemes.filter(
        scheme => scheme.category === value
      );
      setFilteredSchemes(filtered);
    }

  };

  return (

    <Box>

      <Navbar />

      <Box p={6}>

        {/* CENTERED RECOMMEND BUTTON */}

        <Flex justify="center" mb={8}>

          <Button
            colorScheme="purple"
            size="lg"
            px={10}
            py={6}
            fontSize="18px"
            borderRadius="12px"
            onClick={() => navigate("/recommend-form")}
            transition="all 0.2s"

            _hover={{
              transform: "scale(1.05)",
              boxShadow: "lg"
            }}

            _active={{
              transform: "scale(0.95)"
            }}
          >

            {language === "en"
              ? "Get Personalized Recommendations"
              : "தனிப்பட்ட பரிந்துரைகள்"}

          </Button>

        </Flex>


        {/* FILTER */}

        <Select
          placeholder={
            language === "en"
              ? "Filter by Category"
              : "வகை தேர்வு"
          }
          mb={6}
          value={category}
          onChange={(e) => handleFilter(e.target.value)}
        >

          <option value="Women Welfare">Women</option>
          <option value="Education">Student</option>
          <option value="Agriculture">Farmer</option>
          <option value="Health">Health</option>
          <option value="Skill Development">Skill</option>

        </Select>


        {/* SCHEME GRID */}

        <Grid
          templateColumns="repeat(auto-fit,minmax(250px,1fr))"
          gap={6}
        >

          {filteredSchemes.map((scheme) => (
            <SchemeCard
              key={scheme.scheme_id}
              scheme={scheme}
            />
          ))}

        </Grid>

      </Box>

    </Box>

  );
}

export default Home;
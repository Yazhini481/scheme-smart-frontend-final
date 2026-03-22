import { useEffect, useState, useContext } from "react";
import {
  Box,
  Text,
  Badge,
  Button,
  VStack,
  List,
  ListItem,
  Checkbox,
  Progress
} from "@chakra-ui/react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { LanguageContext } from "../context/LanguageContext";
import API from "../api";

function SchemeDetails() {

  const { id } = useParams();
  const { language } = useContext(LanguageContext);

  const [scheme, setScheme] = useState(null);

  // Document readiness state
  const [docsList, setDocsList] = useState([]);
  const [checkedDocs, setCheckedDocs] = useState([]);
  const [readiness, setReadiness] = useState(null);
  const [missingDocs, setMissingDocs] = useState([]);

  useEffect(() => {
  API.get(`/scheme/${id}`)
    .then(res => {
      const data = res.data;
      setScheme(data);

      const docs = (language === "en"
        ? data.required_documents_en
        : data.required_documents_ta
      )?.split(/[,;]/).map(doc => doc.trim()).filter(doc => doc) || [];

      setDocsList(docs);
      setCheckedDocs([]);
      setReadiness(null);
      setMissingDocs(docs);
    });
}, [id, language]);

  if (!scheme) {
    return <Text p={10}>Loading...</Text>;
  }

  const name = language === "en" ? scheme.scheme_name : scheme.scheme_name_tamil;
  const description = language === "en" ? scheme.description_en : scheme.description_ta;
  const eligibility = language === "en" ? scheme.eligibility_en : scheme.eligibility_ta;
  const apply = language === "en" ? scheme.application_process_en : scheme.application_process_ta;

  // Toggle checkbox selection
  const handleCheck = (doc) => {
    if (checkedDocs.includes(doc)) {
      setCheckedDocs(prev => prev.filter(d => d !== doc));
    } else {
      setCheckedDocs(prev => [...prev, doc]);
    }
  };

  // Calculate readiness when button clicked
  const checkReadiness = () => {
    const total = docsList.length;
    const checked = checkedDocs.length;
    const percent = total > 0 ? Math.round((checked / total) * 100) : 0;

    setReadiness(percent);
    setMissingDocs(docsList.filter(d => !checkedDocs.includes(d)));
  };

  return (
    <Box>
      <Navbar />

      <Box maxW="800px" mx="auto" mt={10} p={8} bg="white" borderRadius="12px" boxShadow="lg">
        <VStack align="start" spacing={6}>

          <Badge colorScheme="purple">{scheme.category}</Badge>

          <Text fontSize="28px" fontWeight="bold">{name}</Text>

          {/* Description */}
          <Box>
            <Text fontSize="18px" fontWeight="bold" mb={2}>
              {language === "en" ? "Description" : "விவரம்"}
            </Text>
            <Text color="gray.600">{description}</Text>
          </Box>

          {/* Eligibility */}
          <Box>
            <Text fontSize="18px" fontWeight="bold" mb={2}>
              {language === "en" ? "Eligibility" : "தகுதி"}
            </Text>
            <List styleType="disc" pl={5}>
              {eligibility?.split(/[,;]/).map((item, index) => (
                <ListItem key={index} color="gray.600">{item.trim()}</ListItem>
              ))}
            </List>
          </Box>

          {/* Required Documents with separate checkboxes */}
          <Box>
            <Text fontSize="18px" fontWeight="bold" mb={2}>
              {language === "en" ? "Required Documents" : "தேவையான ஆவணங்கள்"}
            </Text>

            <VStack align="start" spacing={2}>
              {docsList.map((doc, index) => (
                <Checkbox
                  key={index}
                  isChecked={checkedDocs.includes(doc)}
                  onChange={() => handleCheck(doc)}
                  colorScheme="purple"
                >
                  {doc}
                </Checkbox>
              ))}
            </VStack>

            <Button colorScheme="purple" mt={3} onClick={checkReadiness}>
              {language === "en" ? "Check Readiness" : "தயார்தன்மையை சரிபார்"}
            </Button>

            {readiness !== null && (
              <Box mt={3} w="100%">
                <Text fontWeight="bold">
                  {language === "en" ? `Readiness: ${readiness}%` : `தயார்தன்மை: ${readiness}%`}
                </Text>
                <Progress value={readiness} colorScheme="purple" borderRadius="6px" />
                {missingDocs.length > 0 && (
                  <Box mt={2}>
                    <Text fontWeight="bold">
                      {language === "en" ? "Missing Documents:" : "காணவில்லை ஆவணங்கள்:"}
                    </Text>
                    <List pl={5}>
                      {missingDocs.map((doc, index) => (
                        <ListItem key={index} color="red.500">{doc}</ListItem>
                      ))}
                    </List>
                  </Box>
                )}
              </Box>
            )}
          </Box>

          {/* Application Process */}
          <Box>
            <Text fontSize="18px" fontWeight="bold" mb={2}>
              {language === "en" ? "How to Apply" : "விண்ணப்பிக்கும் முறை"}
            </Text>
            <Text color="gray.600">{apply}</Text>
          </Box>

          <Button colorScheme="purple" width="100%" onClick={() => window.open(scheme.official_link)}>
            {language === "en" ? "Apply on Official Website" : "அதிகாரப்பூர்வ இணையதளம்"}
          </Button>

        </VStack>
      </Box>
    </Box>
  );
}

export default SchemeDetails;
import { useState, useEffect } from "react";
import { Box, Text, Input, Button, VStack, Tag, TagLabel } from "@chakra-ui/react";
import API from "../api";
function DocumentReadiness({ schemeId }) {
  const [inputDocs, setInputDocs] = useState("");
  const [result, setResult] = useState(null);

  const checkReadiness = async () => {
  const docsArray = inputDocs.split(",").map(d => d.trim());

  try {
    const response = await API.post("/document-check", {
      scheme_id: schemeId,
      documents: docsArray
    });

    setResult(response.data);
  } catch (error) {
    console.error(error);
  }
};

  return (
    <Box p={5} bg="gray.50" borderRadius="12px" maxW="600px" mx="auto" mt={5}>
      <Text fontSize="18px" fontWeight="bold" mb={3}>Document Readiness Checker</Text>

      <Input
        placeholder="Enter your documents, separated by commas"
        value={inputDocs}
        onChange={e => setInputDocs(e.target.value)}
        mb={3}
      />

      <Button colorScheme="purple" onClick={checkReadiness}>Check Readiness</Button>

      {result && (
        <VStack mt={5} align="stretch">
          <Text><strong>Required Documents:</strong> {result.required_documents.join(", ")}</Text>
          <Text><strong>Provided Documents:</strong> {result.provided_documents.join(", ")}</Text>
          <Text><strong>Missing Documents:</strong> {result.missing_documents.join(", ") || "None"}</Text>
          <Text><strong>Readiness Score:</strong> {result.readiness_score}%</Text>
        </VStack>
      )}
    </Box>
  );
}

export default DocumentReadiness;
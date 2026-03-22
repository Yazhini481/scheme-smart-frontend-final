import { useState } from "react";
import { Box, Button, Input, Heading, VStack, Select } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    username: "",
    age: "",
    gender: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    localStorage.setItem("user", JSON.stringify(user));
    navigate("/home");
  };

  return (

    <Box
      height="100vh"
      display="flex"
      justifyContent="center"
      alignItems="center"
      bgGradient="linear(to-r, blue.400, purple.500)"
    >

      <Box
        bg="white"
        p={10}
        borderRadius="20px"
        boxShadow="xl"
        width="350px"
      >

        <Heading mb={6} textAlign="center">
          SchemeSmart
        </Heading>

        <VStack spacing={4}>

          <Input
            placeholder="Email"
            name="email"
            onChange={handleChange}
          />

          <Input
            placeholder="Username"
            name="username"
            onChange={handleChange}
          />

          <Input
            placeholder="Age"
            name="age"
            type="number"
            onChange={handleChange}
          />

          {/* FIXED GENDER FIELD */}

          <Select
            placeholder="Select Gender"
            name="gender"
            onChange={handleChange}
            defaultvalue=""
            color="gray.700"
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </Select>

          <Button
            colorScheme="blue"
            width="full"
            onClick={handleLogin}
            _hover={{ transform: "scale(1.05)" }}
          >
            Login
          </Button>

        </VStack>

      </Box>

    </Box>

  );
}

export default Login;
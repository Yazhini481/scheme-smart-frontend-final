import { useState, useContext, useRef, useEffect } from "react";
import {
    Box,
    Input,
    Button,
    Text,
    VStack,
    IconButton,
    HStack
} from "@chakra-ui/react";
import { LanguageContext } from "../context/LanguageContext";
import { ChatIcon, CloseIcon } from "@chakra-ui/icons";
import API from "../api";

function Chatbot() {
    const { language } = useContext(LanguageContext);

    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [listening, setListening] = useState(false);
    const [speakingMsg, setSpeakingMsg] = useState(null);

    const recognitionRef = useRef(null);
    const messagesEndRef = useRef(null);
    const voicesRef = useRef([]);

    // Load voices once
    useEffect(() => {
        const loadVoices = () => {
            const voices = window.speechSynthesis.getVoices();
            if (voices.length > 0) {
                voicesRef.current = voices;
            }
        };
        loadVoices();
        window.speechSynthesis.onvoiceschanged = loadVoices;
    }, []);

    // Scroll messages to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    // Speech Recognition
    useEffect(() => {
    const SpeechRecognition = window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Speech Recognition not supported in this browser");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = language === "en" ? "en-US" : "ta-IN";
    recognition.interimResults = false;

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setListening(false);
        sendMessage(transcript);
    };

    recognition.onerror = (err) => {
        console.error("Speech error:", err);
        setListening(false);
    };

    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;

}, [language]);

    // Send message
    const sendMessage = async (text = null) => {
        const messageText = text || input;
        if (!messageText.trim()) return;

        const userMessage = { sender: "user", text: messageText };
        setMessages(prev => [...prev, userMessage]);
        setInput("");

        try {
    const response = await API.post("/chatbot", {
        question: messageText
    });

    const data = response.data;

    const botMessage = { sender: "bot", text: data.answer };
    setMessages(prev => [...prev, botMessage]);
} catch (err) {
    console.error(err);
}
    };

    // Speak message (auto detect Tamil or English)
    const toggleSpeakMessage = (text) => {
        if (!("speechSynthesis" in window)) return;

        if (window.speechSynthesis.speaking) {
            window.speechSynthesis.cancel();
            setSpeakingMsg(null);
            return;
        }

        const cleanText = text.replace(/[0-9]+\./g, "")
            .replace(/[-–—]+/g, "")
            .replace(/Description:/gi, "")
            .replace(/\n/g, " ")
            .trim();

        const utter = new SpeechSynthesisUtterance(cleanText);
        const voices = voicesRef.current;

        // Detect Tamil by Unicode
        const tamilRegex = /[\u0B80-\u0BFF]/;
        const isTamil = tamilRegex.test(cleanText);

        const tamilVoice = voices.find(v => v.name.includes("Valluvar"));
        const englishVoice = voices.find(v => v.name.includes("David") || v.lang === "en-US");

        if (isTamil && tamilVoice) {
            utter.voice = tamilVoice;
            utter.lang = "ta-IN";
        } else if (englishVoice) {
            utter.voice = englishVoice;
            utter.lang = "en-US";
        }

        utter.rate = 0.9;
        utter.onstart = () => setSpeakingMsg(text);
        utter.onend = () => setSpeakingMsg(null);
        utter.onerror = () => setSpeakingMsg(null);

        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utter);
    };

    return (
        <>
            <IconButton
                icon={open ? <CloseIcon /> : <ChatIcon />}
                colorScheme="purple"
                borderRadius="50%"
                size="lg"
                position="fixed"
                bottom="20px"
                right="20px"
                onClick={() => setOpen(!open)}
                boxShadow="lg"
            />

            {open && (
                <Box
                    position="fixed"
                    bottom="90px"
                    right="20px"
                    width="420px"
                    maxW="95vw"
                    height="520px"
                    maxH="90vh"
                    bg="white"
                    borderRadius="16px"
                    boxShadow="2xl"
                    display="flex"
                    flexDirection="column"
                    overflow="hidden"
                >
                    {/* Header */}
                    <Box
                        bgGradient="linear(to-r, purple.500, pink.500)"
                        color="white"
                        px={4}
                        py={3}
                    >
                        <Text fontWeight="bold" fontSize="18px">
                            {language === "en" ? "SchemeSmart Assistant" : "SchemeSmart உதவியாளர்"}
                        </Text>
                    </Box>

                    {/* Messages */}
                    <VStack
                        spacing={3}
                        align="stretch"
                        flex="1"
                        p={4}
                        overflowY="auto"
                        bg="gray.50"
                    >
                        {messages.map((msg, index) => (
                            <Box key={index} alignSelf={msg.sender === "user" ? "flex-end" : "flex-start"}>
                                <Box
                                    bg={msg.sender === "user" ? "purple.500" : "white"}
                                    color={msg.sender === "user" ? "white" : "gray.800"}
                                    px={4}
                                    py={2}
                                    borderRadius="12px"
                                    boxShadow="sm"
                                    maxW="80%"
                                    fontSize="14px"
                                    whiteSpace="pre-line"
                                >
                                    <Text>{msg.text}</Text>
                                    {msg.sender === "bot" && (
                                        <Button
                                            mt={2}
                                            size="sm"
                                            colorScheme={speakingMsg === msg.text ? "red" : "teal"}
                                            onClick={() => toggleSpeakMessage(msg.text)}
                                        >
                                            🔊 {speakingMsg === msg.text
                                                ? language === "en" ? "Stop" : "நிறுத்து"
                                                : language === "en" ? "Listen" : "கேள்"}
                                        </Button>
                                    )}
                                </Box>
                            </Box>
                        ))}
                        <div ref={messagesEndRef}></div>
                    </VStack>

                    {/* Input */}
                    <HStack p={3} borderTop="1px solid" borderColor="gray.200">
                        <Input
                            placeholder={language === "en" ? "Ask..." : "கேளுங்கள்..."}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <Button onClick={() => sendMessage()} colorScheme="purple">
                            {language === "en" ? "Send" : "அனுப்பு"}
                        </Button>
                        <Button
                            colorScheme={listening ? "red" : "teal"}
                            onClick={() => {
                                if (recognitionRef.current) {
                                    setListening(true);
                                    recognitionRef.current.start();
                                }
                            }}
                        >
                            🎤
                        </Button>
                    </HStack>
                </Box>
            )}
        </>
    );
}

export default Chatbot;
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Home from "./pages/Home";
import RecommendationForm from "./pages/RecommendationForm";
import Recommendations from "./pages/Recommendations";
import SchemeDetails from "./pages/SchemeDetails";
import Bookmarks from "./pages/Bookmarks";
import Compare from "./pages/Compare";
import Chatbot from "./components/Chatbot";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/home" element={<Home />} />

        <Route path="/recommend-form" element={<RecommendationForm />} />

        <Route path="/recommendations" element={<Recommendations />} />

        <Route path="/scheme/:id" element={<SchemeDetails />} />

        <Route path="/bookmarks" element={<Bookmarks />} />

        <Route path="/Compare" element={<Compare />} />

      </Routes>
      <Chatbot />
    </BrowserRouter>
  );
}

export default App;
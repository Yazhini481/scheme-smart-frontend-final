import axios from "axios";

const API = axios.create({
  baseURL: "https://salpiform-emmy-peakless.ngrok-free.dev",
  headers: {
    "ngrok-skip-browser-warning": "true"
  }
});

export default API;
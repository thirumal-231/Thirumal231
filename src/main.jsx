import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";
import App from "./App";
import "./index.css";

gsap.registerPlugin(useGSAP, Draggable);

createRoot(document.getElementById("root")).render(<StrictMode><App /></StrictMode>);

import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/inter/wght.css";
import "@fontsource/sora/latin-600.css";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";
import "@fontsource/kaushan-script/latin-400.css";
import "./index.css";
import "./styles/paginas.css";
import "./styles/sri.css";

createRoot(document.getElementById("root")!).render(<App />);

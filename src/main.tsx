import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import App from "./app/App.tsx";
import { arrivedFromSite, setupPageTransitions } from "./app/utils/pageTransitions";
import "./styles/index.css";
import "./styles/motion.css";

setupPageTransitions();

const root = createRoot(document.getElementById("root")!);
// Site içinden gelindiyse geçiş boş sayfayı yakalamasın diye ilk karede çizilir.
// İlk girişte kullanılmaz: ana görselin indirilmesini geciktirir.
if (arrivedFromSite()) flushSync(() => root.render(<App />));
else root.render(<App />);

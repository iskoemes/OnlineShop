import { Route, Routes } from "react-router";
import "./index.css";
import { HomePage, AboutPage } from "./pages";

export default function App() {
  return (
    <Routes>
      <Route path="/home" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
    </Routes>
  );
}

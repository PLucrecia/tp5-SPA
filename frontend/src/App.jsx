import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useRef } from "react";
import { ToastProvider } from "./context/ToastContext";
import Navbar from "./components/Navbar";
import HeroesPage from "./pages/HeroesPage";
import HeroDetailPage from "./pages/HeroDetailPage";

function Layout() {
  const addRef = useRef(null);

  const triggerAdd = () => {
    if (addRef.current) addRef.current();
  };

  return (
    <>
      <Navbar onAdd={triggerAdd} />
      <Routes>
        <Route path="/"       element={<HeroesPage         addRef={addRef} />} />
        <Route path="/marvel" element={<HeroesPage house="marvel" addRef={addRef} />} />
        <Route path="/dc"     element={<HeroesPage house="dc"     addRef={addRef} />} />
        <Route path="/hero/:id" element={<HeroDetailPage />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Layout />
      </ToastProvider>
    </BrowserRouter>
  );
}

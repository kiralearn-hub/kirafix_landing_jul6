import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import KiraFixLanding from "@/pages/KiraFixLanding";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<KiraFixLanding />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;

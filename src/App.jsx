import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Header } from "@/components/Header"
import { Home } from "@/pages/Home"
import { About } from "@/pages/About"
import { Recipes } from "@/pages/Recipes"
import { NotFound } from "@/pages/NotFound"
import { Footer } from "@/components/Footer"

function App() {
  return (
    <>
      <BrowserRouter>
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-teal-50">
          <Header />
          <Routes>
            <Route index element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </>
  )
}

export default App

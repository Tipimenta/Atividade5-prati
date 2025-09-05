import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Search from "./pages/Search";
import Favorites from "./pages/Favorites";

function App() {
 return (
  <Router>
   <Header />
   <main>
    <Routes>
     <Route path="/" element={<Search />} />
     <Route path="/favorites" element={<Favorites />} />
    </Routes>
   </main>
  </Router>
 );
}

export default App;

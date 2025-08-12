import React from "react";
import "./app.less";
import Beranda from "./pages/beranda";
import { Routes, Route } from "react-router-dom";
import Unauthorized from "./pages/401";
import NoPage from "./pages/404";
import Navbar from "./components/navbar";

class App extends React.PureComponent {
  render() {
    return (
      <>
        <Routes>
          <Route path="/" element={<Navbar />} >
            <Route index element={<Beranda />} />
            <Route path="/401" element={<Unauthorized />} />
            <Route path="/404" element={<NoPage />} />
            <Route path="*" element={<Beranda />} />
          </Route>
        </Routes>
      </>
    );
  }
}

export default App;

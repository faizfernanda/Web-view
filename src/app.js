import React from "react";
import "./app.less";
import Beranda from "./pages/beranda";
import DetailBarang from "./pages/detail/DetailBarang";
import DetailLokasiBarang from "./pages/detail/DetailLokasiBarang/DetailLokasiBarang"
import MaterialPerPlant from "./pages/material-per-plant";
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
            <Route path="/barang/:code" element={<DetailBarang />} />
            <Route path="/barang/:code/lokasi/:index" element={<DetailLokasiBarang />} />
            <Route path="/material-per-plant" element={<MaterialPerPlant />} />

          </Route>
        </Routes>
      </>
    );
  }
}

export default App;

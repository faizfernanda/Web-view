import React from "react";
import { useParams } from "react-router-dom";
import "./DetailLokasi.css";

const dummyProductDetail = {
  name: "MAGNET VALVE (B24) DIODE MODULE",
  materialNo: "10010184",
  price: 404375,
  stock: 292,

  photo:
    "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5",

  lokasi: {
    los: "LOS 2",
    ruang: "Ruangan 1",
    lajur: "-",
    rak: "-",
    baris: "-",
    kolom: "-",
    smartcase: "LOS 2",
  }
};

export default function DetailLokasi() {
  const { code } = useParams();
  const data = dummyProductDetail;
  const [activeTab, setActiveTab] = React.useState("lokasi");

  return (
    <div className="lokasi-page">

      {/* FOTO */}
      <div className="lokasi-photo">
        <img src={data.photo} alt="barang" />
      </div>

      {/* INFORMASI */}
      <div className="lokasi-info">
        <h2>{code}</h2>
        <h3>{data.name}</h3>

        <p className="lokasi-label">Material No. {data.materialNo}</p>

        <p className="lokasi-label">Nilai Persediaan</p>
        <h3 className="lokasi-price">
          RP {data.price.toLocaleString("id-ID")},00
        </h3>

        <p className="lokasi-stock">Stock: {data.stock} PC</p>
      </div>

      {/* TAB */}
      <div className="lokasi-tabs">
        <button
          type="button"
          className={activeTab === "lokasi" ? "active" : ""}
          onClick={() => setActiveTab("lokasi")}
        >
          Lokasi
        </button>
        <button
          type="button"
          className={activeTab === "spesifikasi" ? "active" : ""}
          onClick={() => setActiveTab("spesifikasi")}
        >
          Spesifikasi
        </button>
      </div>

      {activeTab === "lokasi" ? (
        <div className="lokasi-table">

          <div className="row">
            <span>Los/Gedung</span>
            <p>: {data.lokasi.los}</p>
          </div>

          <div className="row">
            <span>Ruangan</span>
            <p>: {data.lokasi.ruang}</p>
          </div>

          <div className="row">
            <span>Lajur</span>
            <p>: {data.lokasi.lajur}</p>
          </div>

          <div className="row">
            <span>Rak/Blok</span>
            <p>: {data.lokasi.rak}</p>
          </div>

          <div className="row">
            <span>Baris/Rack/Sub Blok</span>
            <p>: {data.lokasi.baris}</p>
          </div>

          <div className="row">
            <span>Kolom/Kotak</span>
            <p>: {data.lokasi.kolom}</p>
          </div>

          <div className="row">
            <span>Smart Case</span>
            <p>: {data.lokasi.smartcase}</p>
          </div>

        </div>
      ) : (
        <div className="lokasi-spec-card">
          <h4>Spesifikasi Barang</h4>
          <p>
            Konten ini masih berupa dummy text. Gunakan area spesifikasi untuk
            menjelaskan material, dimensi, standar kualitas, serta catatan penting
            yang perlu diketahui teknisi saat menangani barang.
          </p>
          <p>
            Ketika data dari backend sudah tersedia, gantikan teks ini dengan
            informasi asli agar pengguna memperoleh detail yang akurat.
          </p>
        </div>
      )}
    </div>
  );
}

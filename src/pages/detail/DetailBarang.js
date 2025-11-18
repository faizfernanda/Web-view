import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./detail.css";

const dummyProductDetail = {
  name: "RODA SOLID GOLONGAN CC-1",
  photos: [
    "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5",
    "https://images.unsplash.com/photo-1518770660439-4636190af475",
    "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d",
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e",
    "https://images.unsplash.com/photo-1516245834210-c4c142787335",
  ],
  warehouses: [
    { name: "Gudang Persediaan Purwakarta", stok: 292 },
    { name: "Gudang Persediaan Surabaya Gubeng", stok: 106 },
    { name: "Gudang Persediaan Lahat", stok: 64 },
    { name: "Gudang Persediaan Yogyakarta", stok: 56 },
    { name: "Gudang Persediaan Yogyakarta 2", stok: 9 },
  ],
};

export default function DetailBarang() {
  const { code } = useParams();
  const navigate = useNavigate();

  const data = dummyProductDetail;

  const [activeIndex, setActiveIndex] = React.useState(0);

  return (
    <div className="detail-page">

     
      {/* FOTO UTAMA */}
      <div className="detail-photo-main">
        <img src={data.photos[activeIndex]} alt="foto barang" />
        <span className="detail-photo-count">({activeIndex + 1}/5)</span>
      </div>

      {/* THUMBNAIL */}
      <div className="detail-thumbs">
        {data.photos.map((img, index) => (
          <img
            key={index}
            src={img}
            alt=""
            className={
              index === activeIndex ? "detail-thumb active" : "detail-thumb"
            }
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>

      {/* INFO MATERIAL */}
      <div className="detail-info">
        <h3>{data.name}</h3>
        <p className="detail-code">Material No. {code}</p>
      </div>

      {/* LIST GUDANG */}
      <div className="detail-warehouse-list">
        {data.warehouses.map((w, i) => (
          <div className="detail-warehouse-card" key={i}>
            <div>
              <h4>{w.name}</h4>
              <p>Stok : {w.stok} pc</p>
            </div>
           <button
            className="detail-button"
            onClick={() => {
              if (typeof window !== "undefined" && window.sessionStorage) {
                window.sessionStorage.setItem("lokasiWarehouseName", w.name);
              }
              navigate(`/barang/${code}/lokasi/${i}`, {
                state: { warehouseName: w.name },
              });
            }}
          >
            Lihat Detail
          </button>

          </div>
        ))}
      </div>

    </div>
  );
}

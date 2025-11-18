import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";
import { dummyInventory } from "../../data/inventory";

const SLOC_IMAGE = `${process.env.PUBLIC_URL || ""}/assets/images/sloc.png`;

export default function MaterialPerPlant() {
  const navigate = useNavigate();

  const slocGroups = useMemo(() => {
    const map = new Map();

    dummyInventory.forEach((item) => {
      if (!map.has(item.sloc)) {
        map.set(item.sloc, {
          sloc: item.sloc,
          plant: item.plant,
          los: item.los,
          ruang: item.ruang,
          rak: item.rak,
          items: [],
        });
      }
      map.get(item.sloc).items.push(item);
    });

    return Array.from(map.values());
  }, []);

  return (
    <div className="material-plant-page">

    
      {/* GRID SLOC */}
      <div className="material-grid">
        {slocGroups.map((group) => (
          <div
            className="material-sloc-card"
            key={group.sloc}
            onClick={() => navigate(`/cek-barang?sloc=${group.sloc}`)}
          >
            <img src={SLOC_IMAGE} className="material-sloc-img" alt="sloc" />
            <h4>{group.sloc}</h4>
            
          </div>
        ))}
      </div>

    </div>
  );
}

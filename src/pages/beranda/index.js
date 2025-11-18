import React, { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { Popup, Button, Selector } from "antd-mobile";
import {
  FilterOutline,
  ScanCodeOutline,
  LoopOutline,
  UnorderedListOutline,
  DownOutline,
} from "antd-mobile-icons";
import "./style.css";
import { useNavigate } from "react-router-dom";
import { dummyInventory } from "../../data/inventory";

const EMPTY_STATE_IMAGE = `${process.env.PUBLIC_URL || ""}/assets/images/search-empty.png`;

export default function CekBarang({ inventoryData = dummyInventory }) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("atoz");
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedPlants, setSelectedPlants] = useState([]);
  const [selectedSlocs, setSelectedSlocs] = useState([]);
  const [selectedLos, setSelectedLos] = useState([]);
  const [selectedRuang, setSelectedRuang] = useState([]);
  const [selectedRak, setSelectedRak] = useState([]);
  const [showPlantOptions, setShowPlantOptions] = useState(false);
  const [showSlocOptions, setShowSlocOptions] = useState(false);
  const [showLosOptions, setShowLosOptions] = useState(false);
  const [showRuangOptions, setShowRuangOptions] = useState(false);
  const [showRakOptions, setShowRakOptions] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scanOpen, setScanOpen] = useState(false);
  const [scanError, setScanError] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const scanFrameRef = useRef(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const buildOptions = useCallback(
    (key) =>
      Array.from(
        new Set(
          inventoryData
            .map((item) => item[key])
            .filter((value) => typeof value === "string" && value.trim() !== "")
        )
      ),
    [inventoryData]
  );

  const plantOptions = useMemo(
    () =>
      buildOptions("plant"),
    [buildOptions]
  );
  const slocOptions = useMemo(() => buildOptions("sloc"), [buildOptions]);
  const losOptions = useMemo(() => buildOptions("los"), [buildOptions]);
  const ruangOptions = useMemo(() => buildOptions("ruang"), [buildOptions]);
  const rakOptions = useMemo(() => buildOptions("rak"), [buildOptions]);
  const hasActiveFilters =
    selectedPlants.length > 0 ||
    selectedSlocs.length > 0 ||
    selectedLos.length > 0 ||
    selectedRuang.length > 0 ||
    selectedRak.length > 0;

  useEffect(() => {
    setSelectedPlants((prev) => prev.filter((plan) => plantOptions.includes(plan)));
  }, [plantOptions]);

  useEffect(() => {
    setSelectedSlocs((prev) => prev.filter((sloc) => slocOptions.includes(sloc)));
  }, [slocOptions]);

  useEffect(() => {
    setSelectedLos((prev) => prev.filter((los) => losOptions.includes(los)));
  }, [losOptions]);

  useEffect(() => {
    setSelectedRuang((prev) => prev.filter((ruang) => ruangOptions.includes(ruang)));
  }, [ruangOptions]);

  useEffect(() => {
    setSelectedRak((prev) => prev.filter((rak) => rakOptions.includes(rak)));
  }, [rakOptions]);

  const handlePlantSelect = useCallback((values) => {
    setSelectedPlants(values);
  }, []);

  const handleSlocSelect = useCallback((values) => {
    setSelectedSlocs(values);
  }, []);
  const handleLosSelect = useCallback((values) => {
    setSelectedLos(values);
  }, []);
  const handleRuangSelect = useCallback((values) => {
    setSelectedRuang(values);
  }, []);
  const handleRakSelect = useCallback((values) => {
    setSelectedRak(values);
  }, []);
  const handleMenuFilter = useCallback((target) => {
    setMenuOpen(false);
    setFilterOpen(true);
    setShowPlantOptions(target === "plant");
    setShowSlocOptions(target === "sloc");
    setShowLosOptions(target === "los");
    setShowRuangOptions(target === "ruang");
    setShowRakOptions(target === "rak");
  }, []);

  const handleCreatePengajuan = useCallback(() => {
    setMenuOpen(false);
    navigate("/pengajuan");
  }, [navigate]);

  const handleGoToMaterialPerPlant = useCallback(() => {
    setMenuOpen(false);
    navigate("/material-per-plant");
  }, [navigate]);

  useEffect(() => {
    const openMenuListener = () => setMenuOpen(true);
    window.addEventListener("beranda-menu-open", openMenuListener);
    return () => {
      window.removeEventListener("beranda-menu-open", openMenuListener);
    };
  }, []);

  useEffect(() => {
    if (!filterOpen) {
      setShowPlantOptions(false);
      setShowSlocOptions(false);
      setShowLosOptions(false);
      setShowRuangOptions(false);
      setShowRakOptions(false);
    }
  }, [filterOpen]);

  const filteredItems = useMemo(() => {
    let items = [...inventoryData];
    if (selectedPlants.length > 0) {
      items = items.filter((item) => item.plant && selectedPlants.includes(item.plant));
    }
    if (selectedSlocs.length > 0) {
      items = items.filter((item) => item.sloc && selectedSlocs.includes(item.sloc));
    }
    if (selectedLos.length > 0) {
      items = items.filter((item) => item.los && selectedLos.includes(item.los));
    }
    if (selectedRuang.length > 0) {
      items = items.filter((item) => item.ruang && selectedRuang.includes(item.ruang));
    }
    if (selectedRak.length > 0) {
      items = items.filter((item) => item.rak && selectedRak.includes(item.rak));
    }

    items = items.filter((i) =>
      [i.name, i.code].some((s) => s.toLowerCase().includes(search.toLowerCase()))
    );

    items.sort((a, b) =>
      sortBy === "atoz"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

    return items;
  }, [search, selectedPlants, selectedSlocs, selectedLos, selectedRuang, selectedRak, sortBy, inventoryData]);

  const resetFilters = useCallback(() => {
    setSearch("");
    setSelectedPlants([]);
    setSelectedSlocs([]);
    setSelectedLos([]);
    setSelectedRuang([]);
    setSelectedRak([]);
    setShowPlantOptions(false);
    setShowSlocOptions(false);
    setShowLosOptions(false);
    setShowRuangOptions(false);
    setShowRakOptions(false);
    setSortBy("atoz");
  }, []);

  const stopScanner = useCallback(() => {
    if (scanFrameRef.current) {
      cancelAnimationFrame(scanFrameRef.current);
      scanFrameRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsScanning(false);
    setUploadingImage(false);
  }, []);

  const handleScanResult = useCallback(
    (value) => {
      if (!value) return;
      stopScanner();
      setSearch(value.trim());
      setScanOpen(false);
    },
    [setSearch, stopScanner]
  );

  const triggerImageUpload = useCallback(() => {
    setScanError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      fileInputRef.current.click();
    }
  }, []);

  const handleImageUpload = useCallback(
    async (event) => {
      const file = event.target.files?.[0];
      if (!file) return;
      event.target.value = "";

      setUploadingImage(true);
      setScanError("");

      const decodeWithBarcodeDetector = async () => {
        const loadImageElement = () =>
          new Promise((resolve, reject) => {
            const url = URL.createObjectURL(file);
            const img = new Image();
            img.onload = () => {
              URL.revokeObjectURL(url);
              resolve(img);
            };
            img.onerror = (error) => {
              URL.revokeObjectURL(url);
              reject(error);
            };
            img.src = url;
          });

        const imageElement = await loadImageElement();
        const detector = new window.BarcodeDetector({ formats: ["qr_code"] });
        const barcodes = await detector.detect(imageElement);
        return barcodes[0]?.rawValue || "";
      };

      const decodeWithApi = async () => {
        const formData = new FormData();
        formData.append("file", file, file.name || "qr.png");
        const response = await fetch("https://api.qrserver.com/v1/read-qr-code/", {
          method: "POST",
          body: formData,
        });
        if (!response.ok) {
          throw new Error("QR API error");
        }
        const payload = await response.json();
        return payload?.[0]?.symbol?.[0]?.data || "";
      };

      try {
        const value = window.BarcodeDetector
          ? await decodeWithBarcodeDetector()
          : await decodeWithApi();

        if (value) {
          handleScanResult(value);
        } else {
          setScanError("QR tidak ditemukan. Pastikan kode terlihat jelas.");
        }
      } catch (error) {
        console.error("Image scan error:", error);
        setScanError("Gagal membaca QR dari gambar yang diunggah.");
      } finally {
        setUploadingImage(false);
      }
    },
    [handleScanResult]
  );

  useEffect(() => {
    if (!scanOpen) {
      stopScanner();
      return;
    }

    let cancelled = false;

    const initScanner = async () => {
      setScanError("");

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setScanError("Kamera tidak tersedia di perangkat ini.");
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });

        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
        setIsScanning(true);

        if (!window.BarcodeDetector) {
          setScanError("Peramban tidak mendukung pemindaian QR otomatis.");
          stopScanner();
          return;
        }

        const detector = new window.BarcodeDetector({ formats: ["qr_code"] });

        const scanLoop = async () => {
          if (!videoRef.current) return;
          try {
            const barcodes = await detector.detect(videoRef.current);
            if (barcodes.length > 0) {
              handleScanResult(barcodes[0].rawValue || "");
              return;
            }
          } catch (error) {
            console.error("QR detect error:", error);
            setScanError("Gagal membaca QR. Silakan coba lagi.");
            stopScanner();
            return;
          }
          scanFrameRef.current = requestAnimationFrame(scanLoop);
        };

        scanFrameRef.current = requestAnimationFrame(scanLoop);
      } catch (error) {
        console.error("Scanner init error:", error);
        setScanError("Gagal mengakses kamera.");
        stopScanner();
      }
    };

    initScanner();

    return () => {
      cancelled = true;
      stopScanner();
    };
  }, [scanOpen, stopScanner, handleScanResult]);

  return (
    <div className="cek-page">

      
      {/* SEARCH */}
      <div className="cek-search-box">
        <input
          className="cek-search-input"
          placeholder="Cari Nama Barang"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="cek-fab" onClick={() => setScanOpen(true)}>
        <ScanCodeOutline fontSize={26} color="white" />
        </div>
        <Button
          fill="none"
          className={`cek-filter-btn${hasActiveFilters ? " active" : ""}`}
          onClick={() => setFilterOpen(true)}
          title="Filter berdasarkan Plant/Sloc"
        >
          <FilterOutline />
        </Button>
        <Button
          fill="none"
          className="cek-filter-btn"
          onClick={() => setSortOpen(true)}
          title="Urutkan daftar"
        >
          <UnorderedListOutline />
        </Button>
        <Button
          fill="none"
          className="cek-filter-btn cek-reset-btn"
          onClick={resetFilters}
          title="Reset filter dan pencarian"
        >
          <LoopOutline />
        </Button>
        
      </div>
        
      {/* GRID */}
      <div className="cek-grid">
        {filteredItems.length === 0 ? (
          <div className="cek-empty-state">
            <img
              src={EMPTY_STATE_IMAGE}
              alt="Pencarian kosong"
              className="cek-empty-image"
            />
            <p className="cek-empty-text">Item yang dicari tidak tersedia</p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <div
              className="cek-card"
              key={item.code}
              onClick={() => navigate(`/barang/${item.code}`)}
            >
              <img src={item.image} alt={item.name} className="cek-img" />
              <div className="cek-card-info">
                <h4>{item.code}</h4>
                <p>{item.name}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* MENU POPUP */}
      <Popup
        visible={menuOpen}
        onMaskClick={() => setMenuOpen(false)}
        position="right"
        style={{ "--z-index": 2000 }}
        bodyStyle={{
          width: "70%",
          padding: "16px",
        }}
      >
        <div className="cek-menu-panel">
          <Button block  className="cek-menu-btn" onClick={handleCreatePengajuan}>
            Buat Pengajuan
          </Button>
          <Button
            block
            className="cek-menu-btn"
            onClick={handleGoToMaterialPerPlant}
          >
            Material per Plant
          </Button>
          <Button
            block
            className="cek-menu-btn"
            onClick={() => handleMenuFilter("sloc")}
          >
            Material per SLoc
          </Button>
        </div>
      </Popup>

      {/* FILTER POPUP */}
      <Popup
        visible={filterOpen}
        onMaskClick={() => setFilterOpen(false)}
        position="bottom"
        bodyStyle={{ borderRadius: "16px 16px 0 0", padding: "16px" }}
      >
        <div className="cek-filter-panel">
          <h3 className="cek-filter-title">Filter Material</h3>

          <div className="cek-filter-section">
            <div className="cek-filter-label">
              <div className="cek-filter-label-text">
                <span>Plan</span>
                <small>Pilih satu atau lebih plan</small>
              </div>
              <button
                type="button"
                className="cek-filter-toggle"
                onClick={() => setShowPlantOptions((prev) => !prev)}
              >
                {showPlantOptions ? "Sembunyikan" : "Pilih"}
                <DownOutline
                  className={`cek-filter-toggle-icon${
                    showPlantOptions ? " open" : ""
                  }`}
                />
              </button>
            </div>
            {showPlantOptions &&
              (plantOptions.length > 0 ? (
                <Selector
                  multiple
                  columns={2}
                  options={plantOptions.map((plan) => ({ label: plan, value: plan }))}
                  value={selectedPlants}
                  onChange={handlePlantSelect}
                  className="cek-filter-selector"
                />
              ) : (
                <p className="cek-filter-empty">Data plan tidak tersedia.</p>
              ))}
          </div>

          <div className="cek-filter-section">
            <div className="cek-filter-label">
              <div className="cek-filter-label-text">
                <span>Sloc</span>
                <small>Pilih satu atau lebih Sloc</small>
              </div>
              <button
                type="button"
                className="cek-filter-toggle"
                onClick={() => setShowSlocOptions((prev) => !prev)}
              >
                {showSlocOptions ? "Sembunyikan" : "Pilih"}
                <DownOutline
                  className={`cek-filter-toggle-icon${
                    showSlocOptions ? " open" : ""
                  }`}
                />
              </button>
            </div>
            {showSlocOptions &&
              (slocOptions.length > 0 ? (
                <Selector
                  multiple
                  columns={2}
                  options={slocOptions.map((sloc) => ({ label: sloc, value: sloc }))}
                  value={selectedSlocs}
                  onChange={handleSlocSelect}
                  className="cek-filter-selector"
                />
              ) : (
                <p className="cek-filter-empty">Data SLoc tidak tersedia.</p>
              ))}
          </div>

          <div className="cek-filter-section">
            <div className="cek-filter-label">
              <div className="cek-filter-label-text">
                <span>LOS</span>
                <small>Pilih satu atau lebih LOS</small>
              </div>
              <button
                type="button"
                className="cek-filter-toggle"
                onClick={() => setShowLosOptions((prev) => !prev)}
              >
                {showLosOptions ? "Sembunyikan" : "Pilih"}
                <DownOutline
                  className={`cek-filter-toggle-icon${showLosOptions ? " open" : ""}`}
                />
              </button>
            </div>
            {showLosOptions &&
              (losOptions.length > 0 ? (
                <Selector
                  multiple
                  columns={2}
                  options={losOptions.map((los) => ({ label: los, value: los }))}
                  value={selectedLos}
                  onChange={handleLosSelect}
                  className="cek-filter-selector"
                />
              ) : (
                <p className="cek-filter-empty">Data LOS tidak tersedia.</p>
              ))}
          </div>

          <div className="cek-filter-section">
            <div className="cek-filter-label">
              <div className="cek-filter-label-text">
                <span>Ruang</span>
                <small>Pilih satu atau lebih ruang</small>
              </div>
              <button
                type="button"
                className="cek-filter-toggle"
                onClick={() => setShowRuangOptions((prev) => !prev)}
              >
                {showRuangOptions ? "Sembunyikan" : "Pilih"}
                <DownOutline
                  className={`cek-filter-toggle-icon${
                    showRuangOptions ? " open" : ""
                  }`}
                />
              </button>
            </div>
            {showRuangOptions &&
              (ruangOptions.length > 0 ? (
                <Selector
                  multiple
                  columns={2}
                  options={ruangOptions.map((ruang) => ({ label: ruang, value: ruang }))}
                  value={selectedRuang}
                  onChange={handleRuangSelect}
                  className="cek-filter-selector"
                />
              ) : (
                <p className="cek-filter-empty">Data ruang tidak tersedia.</p>
              ))}
          </div>

          <div className="cek-filter-section">
            <div className="cek-filter-label">
              <div className="cek-filter-label-text">
                <span>Rak</span>
                <small>Pilih satu atau lebih rak</small>
              </div>
              <button
                type="button"
                className="cek-filter-toggle"
                onClick={() => setShowRakOptions((prev) => !prev)}
              >
                {showRakOptions ? "Sembunyikan" : "Pilih"}
                <DownOutline
                  className={`cek-filter-toggle-icon${showRakOptions ? " open" : ""}`}
                />
              </button>
            </div>
            {showRakOptions &&
              (rakOptions.length > 0 ? (
                <Selector
                  multiple
                  columns={2}
                  options={rakOptions.map((rak) => ({ label: rak, value: rak }))}
                  value={selectedRak}
                  onChange={handleRakSelect}
                  className="cek-filter-selector"
                />
              ) : (
                <p className="cek-filter-empty">Data rak tidak tersedia.</p>
              ))}
          </div>

          <div className="cek-filter-actions">
            <Button
              block
              fill="outline"
              className="cek-filter-clear-btn"
              onClick={() => {
                setSelectedPlants([]);
                setSelectedSlocs([]);
                setSelectedLos([]);
                setSelectedRuang([]);
                setSelectedRak([]);
              }}
            >
              Bersihkan Pilihan
            </Button>
            <Button block color="primary" onClick={() => setFilterOpen(false)}>
              Terapkan Filter
            </Button>
          </div>
        </div>
      </Popup>

      {/* SORT POPUP */}
      <Popup visible={sortOpen} onMaskClick={() => setSortOpen(false)} position="bottom"
        bodyStyle={{ borderRadius: "16px 16px 0 0", padding: "16px" }}>
        <div className="cek-sort">
          <h3 className="cek-sort-title">Urutkan</h3>

          <Button block className={sortBy === "atoz" ? "cek-sort-btn active" : "cek-sort-btn"}
            onClick={() => setSortBy("atoz")}>
            A → Z
          </Button>

          <Button block className={sortBy === "ztoa" ? "cek-sort-btn active" : "cek-sort-btn"}
            onClick={() => setSortBy("ztoa")}>
            Z → A
          </Button>
        </div>
      </Popup>

      {/* SCAN POPUP */}
      <Popup
        visible={scanOpen}
        onMaskClick={() => setScanOpen(false)}
        position="bottom"
        bodyStyle={{ borderRadius: "16px 16px 0 0", padding: "16px" }}
      >
        <div className="cek-scan">
          <h3 className="cek-scan-title">Scan QR Material</h3>
          <div className="cek-scan-view">
            <video
              ref={videoRef}
              className="cek-scan-video"
              playsInline
              autoPlay
              muted
            ></video>
            {!scanError && !isScanning && (
              <span className="cek-scan-status">Menyiapkan kamera...</span>
            )}
          </div>
          {uploadingImage && <p className="cek-scan-uploading">Sedang membaca gambar...</p>}
          {scanError && <p className="cek-scan-error">{scanError}</p>}
          <p className="cek-scan-hint">
            Arahkan QR code ke kamera atau unggah foto QR apabila kamera WebView tidak bisa digunakan.
          </p>
          <Button
            block
            fill="outline"
            className="cek-scan-upload-btn"
            onClick={triggerImageUpload}
          >
            Unggah Foto QR
          </Button>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleImageUpload}
          />
          <Button block color="primary" onClick={() => setScanOpen(false)}>
            Tutup
          </Button>
        </div>
      </Popup>

    </div>
  );
}

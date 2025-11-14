import { Button } from 'antd-mobile';
import React, { useEffect, useState } from 'react'
import useTokenStore from '../../stores/useTokenStore';
import { useLocation, useNavigate } from 'react-router-dom';
import defaultPhoto from "../../assets/img/default-photo.jpg";

export default function Beranda() {
    const navigate = useNavigate();
    const location = useLocation();

    const [data, setData] = useState(null);
    const [imageSrc, setImageSrc] = useState(null);
    const { token, setToken, clearToken } = useTokenStore();

    useEffect(() => {
        const currentPath = location.pathname;

        const params = new URLSearchParams(window.location.search);
        const vValue = params.get("vT");

        if (vValue) {
            setToken(vValue);
            if (currentPath !== "/") {
                navigate("/", { replace: true });
            }
        } else {
            if (token) {
                if (currentPath === "") {
                    navigate("/", { replace: true });
                }
            } else {
                if (currentPath !== "/401") {
                    navigate("/401", { replace: true });
                }
            }
        }
    }, [token, location.pathname]);

    useEffect(() => {
        if (token) {
            fetchUserData();
            if (data) fetchImage();
        }
    }, [token]);

    // Fetch image hanya setelah data sukses didapat
    useEffect(() => {
        if (data && data.status === "Success" && data.data?.profile_URL) {
            fetchImage(data.data.profile_URL);
        }
    }, [data]);

    const fetchUserData = async () => {
        const url =
            "https://api-beta.kai.id/qa/kaisuperapps/auth-sso/validate-token-esa";

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (response.status === 401) {
                // clear token jika return 401
                clearToken();
                navigate("/401");
                // window.location.replace("/#/401");
            } else if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            } else {
                navigate("/");
            }

            const result = await response.json();
            setData(result);
        } catch (error) {
            console.error("Fetch error:", error.message);
        }
    };

    const fetchImage = async () => {
        try {
            const response = await fetch(data["data"]["profile_URL"], {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            if (!response.ok) throw new Error("Gagal fetch image");

            const blob = await response.blob();
            const objectUrl = URL.createObjectURL(blob);
            setImageSrc(objectUrl);

            return () => URL.revokeObjectURL(objectUrl); // cleanup
        } catch (err) {
            console.error("Error fetch image:", err);
        }
    };

    return <>
        <div className="container" style={{ textAlign: 'center', padding: "16px" }}>
            <h1 style={{ marginBottom: "36px" }}>Beranda</h1>

            <h3>Data Pekerja : </h3>

            {data ? (
                <>
                    {data.status === "Success" ? (
                        <div>
                            <div style={{ marginBottom: "8px" }}>Nipp : {data["data"]["nipp"]}</div>
                            <div style={{ marginBottom: "8px" }}>Nama : {data["data"]["nama"]}</div>
                            <div style={{ marginBottom: "8px" }}>Grade : {data["data"]["grade"]}</div>
                            <div style={{ marginBottom: "8px" }}>Unit : {data["data"]["unit"]}</div>
                            <div style={{ marginBottom: "8px" }}>Posisi : {data["data"]["posisi"]}</div>
                            <div style={{ marginBottom: "8px" }}>Area : {data["data"]["area"]}</div>
                            <div style={{ marginBottom: "8px" }}>Perusahaan : {data["data"]["company_code"]}</div>
                            <div style={{ marginBottom: "8px" }}>
                                <img src={imageSrc || defaultPhoto} alt="Profile" width={100} />
                            </div>
                        </div>
                    ) : (
                        <div style={{ color: "red" }}>{data.message || "Terjadi kesalahan"}</div>
                    )}
                </>
            ) : (
                <div>
                    {/* <p>Token : {token}</p>
                    <p>{JSON.stringify(data)}</p> */}
                    <p>Loading data...</p>
                </div>
            )}

            <Button onClick={() => navigate("/")}>Ke Beranda</Button>
            <Button onClick={() => navigate("/401")}>Unauthorized</Button>
            <Button onClick={() => navigate("/404")}>Not Found</Button>
            <Button onClick={() => {
                clearToken();
                navigate("/", { replace: true });
            }}>Clear Token</Button>
        </div>
    </>;
}
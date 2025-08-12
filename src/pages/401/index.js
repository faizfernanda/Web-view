import React from 'react'
import { Button } from "antd-mobile";
import { useNavigate } from 'react-router-dom';
import useTokenStore from '../../stores/useTokenStore';

export default function Unauthorized() {
    const navigate = useNavigate();

    // const closeApp = () => {
    //     window.WindVane.call(
    //         "WVNavigator",
    //         "pop",
    //         {},
    //         function (e) {
    //             console.log("Close successfully");
    //         },
    //         function (e) {
    //             alert("Failed to close");
    //         }
    //     );
    // };

    return (
        <div className="container" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "1em 1em" }}>
            <div style={{ marginBottom: "32px" }} >
                <img src={require("../../assets/icons/esa-unauthorized.png")} alt="Esa Unauthorized" height={350} />
            </div>
            <h1 style={{ marginBottom: "16px", fontSize: "20px", fontWeight: "600", color: "#0B56A7" }}>Unauthorized</h1>
            <h3 style={{ marginBottom: "32px", fontWeight: "400", fontSize: "14px" }}>Anda tidak memiliki hak untuk mengakses halaman/fitur ini.</h3>

            {/* <Button
                style={{ marginBottom: "32px", color: "white", backgroundColor: "#0B56A7", borderRadius: "8px", fontSize: "14px", padding: "12px", fontWeight: "600" }}
                block
                onClick={() => { closeApp() }}
            >
                Masuk Dengan ESA
            </Button> */}

            <div style={{ marginBottom: "16px" }}>
                <Button onClick={() => navigate("/")}>Ke Beranda</Button>
                <Button onClick={() => navigate("/401")}>Unauthorized</Button>
                <Button onClick={() => navigate("/404")}>Not Found</Button>
                <Button onClick={() => {
                    useTokenStore.getState().clearToken();
                    navigate("/", { replace: true });
                }}>Clear Token</Button>
            </div>

            {/* <p style={{ fontWeight: "600", fontSize: "12px", color: "#818181" }}>1.2.0 (34)</p>
            <p style={{ fontSize: "12px", color: "#818181" }}>Aplikasi TraMMS KAI</p> */}
        </div>
    );
}
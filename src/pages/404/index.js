import { Button } from "antd-mobile";
import { useNavigate } from "react-router-dom";
import useTokenStore from "../../stores/useTokenStore";

const NoPage = () => {
    const navigate = useNavigate();

    return (
        <div className="container-fluid" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "1em 1em" }}>
            <div style={{ marginBottom: "32px" }} >
                <img src={require("../../assets/icons/icon-404.png")} alt="Icon 404" height={300} />
            </div>
            <h1 style={{ marginBottom: "16px", fontSize: "20px", fontWeight: "600", color: "#0B56A7" }}>404 - Not Found</h1>
            <h3 style={{ marginBottom: "32px", fontWeight: "400", fontSize: "14px" }}>Ups! Halaman yang Anda cari tidak ditemukan.</h3>
            <div style={{ marginBottom: "16px" }}>
                <Button onClick={() => navigate("/")}>Ke Beranda</Button>
                <Button onClick={() => navigate("/401")}>Unauthorized</Button>
                <Button onClick={() => navigate("/404")}>Not Found</Button>
                <Button onClick={() => {
                    useTokenStore.getState().clearToken();
                    navigate("/", { replace: true });
                }}>Clear Token</Button>
            </div>
        </div>
    );
};

export default NoPage;

import React from 'react';
import { LeftOutline, MoreOutline } from 'antd-mobile-icons'
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const [navbarHeight, setNavbarHeight] = React.useState(115);

    const spaceNavbar = 10;

    const lokasiDetailMatch = location.pathname.match(/^\/barang\/([^/]+)\/lokasi\/[^/]+$/);
    let lokasiWarehouseName = "";
    if (lokasiDetailMatch) {
        const stateWarehouse = location.state && location.state.warehouseName;
        if (stateWarehouse) {
            lokasiWarehouseName = stateWarehouse;
            if (typeof window !== "undefined" && window.sessionStorage) {
                window.sessionStorage.setItem("lokasiWarehouseName", stateWarehouse);
            }
        } else if (typeof window !== "undefined" && window.sessionStorage) {
            lokasiWarehouseName = window.sessionStorage.getItem("lokasiWarehouseName") || "";
        }
    }

    const isBeranda =
        location.pathname === '/' ||
        location.pathname === '' ||
        location.pathname === '/beranda';

    const closeApp = () => {
        if (isBeranda) {
            window.WindVane.call(
                "WVNavigator",
                "pop",
                {},
                function (e) {
                    console.log("Close successfully");
                },
                function (e) {
                    console.warn("Failed to close:", e);
                }
            );
            return;
        }

        if (lokasiDetailMatch) {
            navigate(`/barang/${lokasiDetailMatch[1]}`);
            return;
        }

        navigate('/');
    };

    const openQuickMenu = () => {
        window.dispatchEvent(new Event("beranda-menu-open"));
    };

    window.WindVane.call('WVNavigationBar', 'getHeight', null, function (e) {
        let navbar = JSON.stringify(e);
        setNavbarHeight(navbar.actionBarHeight);
    }, function (e) {
        // alert('failure:' + JSON.stringify(e));
    });

    const titles = {
        '/': 'Cek Ketersediaan Barang',
        '/beranda': 'Cek Ketersediaan Barang',
        '/401': 'Unauthorized',
        '/404': 'Not Found',
        '/material-per-plant': 'Kantor Pusat',
    };

    const getTitleInfo = () => {
        if (lokasiDetailMatch) {
            return {
                title: `${lokasiDetailMatch[1]}`,
                subtitle: lokasiWarehouseName || 'Detail Lokasi'
            };
        }
        const detailBarangMatch = location.pathname.match(/^\/barang\/([^/]+)$/);
        if (detailBarangMatch) {
            return {
                title: `Detail Barang`,
                subtitle: ''
            };
        }
        const title = titles[location.pathname] || 'Cek Ketersediaan Barang';
        const subtitle = location.pathname === '/material-per-plant' ? '' : '';
        return { title, subtitle };
    };

    const { title, subtitle } = getTitleInfo();

    return (
        <>
            <nav className="navbar fixed-top bg-white shadow-sm d-flex align-items-center"
                style={{  minHeight: `${navbarHeight - spaceNavbar}px`, boxShadow: '0px 2px 12px 0px #00000014' }}>
                <div className="d-flex align-items-center justify-content-between w-100" style={{marginTop: `${spaceNavbar}px`}}>
                    <div className="d-flex align-items-center">
                        <LeftOutline color="#202020" fontSize={20} style={{ marginRight: "16px" }} onClick={closeApp} />
                        <div>
                            <h5 className="mb-0">{title}</h5>
                            {subtitle && (
                                <small style={{ color: '#6b7280', fontWeight: 500 }}>{subtitle}</small>
                            )}
                        </div>
                    </div>
                    {isBeranda && (
                        <button
                            type="button"
                            onClick={openQuickMenu}
                            style={{
                                border: '1px solid #d1d5db',
                                background: '#ffffff',
                                borderRadius: '12px',
                                width: '42px',
                                height: '42px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <MoreOutline fontSize={20} color="#202020" />
                        </button>
                    )}
                </div>
            </nav>

            <div style={{ marginTop: '100px' }}>
                <Outlet />
            </div>
        </>
    );

}

export default Navbar;

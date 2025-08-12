
import React from 'react';
import { LeftOutline } from 'antd-mobile-icons'
import { Outlet, useLocation } from 'react-router-dom';

function Navbar() {
    const location = useLocation();
    const [navbarHeight, setNavbarHeight] = React.useState(115);

    const spaceNavbar = 50;

    const closeApp = () => {
        // if (getTitle() === 'Skeleton Mobile') {
            // If the title is Skeleton Mobile, close the app using WindVane
            window.WindVane.call(
                "WVNavigator",
                "pop",
                {},
                function (e) {
                    console.log("Close successfully");
                },
                function (e) {
                    alert("Failed to close");
                }
            );
        // } else {
        //     // If the title is not Skeleton Mobile, go back to the previous page
        //     window.history.back();
        // }
    };

    window.WindVane.call('WVNavigationBar', 'getHeight', null, function (e) {
        let navbar = JSON.stringify(e);
        setNavbarHeight(navbar.actionBarHeight);
    }, function (e) {
        // alert('failure:' + JSON.stringify(e));
    });

    const titles = {
        '/beranda': 'Beranda',
        '/401': 'Unauthorized',
        '/404': 'Not Found',
    };

    const getTitle = () => titles[location.pathname] || 'Skeleton Mobile';

    return (
        <>
            <nav className="navbar fixed-top bg-white shadow-sm d-flex align-items-center"
                style={{ padding: '1rem', minHeight: `${navbarHeight - spaceNavbar}px`, boxShadow: '0px 2px 12px 0px #00000014' }}>
                <div className="d-flex align-items-center" style={{marginTop: `${spaceNavbar}px`}}>
                    <LeftOutline color="#202020" fontSize={20} style={{ marginRight: "16px" }} onClick={closeApp} />
                    <h5 className="mb-0" style={{ marginRight: "60px" }}>{getTitle()}</h5>
                </div>
            </nav>

            <div style={{ marginTop: '130px' }}>
                <Outlet />
            </div>
        </>
    );

}

export default Navbar;
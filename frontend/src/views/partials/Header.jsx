import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/auth";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { logout } from "../../utils/auth";
import { faBook, faBookOpen } from "@fortawesome/free-solid-svg-icons";

function Header() {
    const { isLoggedIn, user: getUser } = useAuthStore();
    const user = getUser();
    const location = useLocation();

    const navItems = [
        { name: "Home", path: "/main" },
        { name: "Search Articles", path: "/search/" },
        { name: "About", path: "/about/" },
        { name: "Contact", path: "/contact/" },
    ];

    return (
        <header className="bg-dark shadow-sm sticky-top">
            <nav className="navbar navbar-expand-lg navbar-dark px-5">
                {/* Brand with icons + name */}
                <Link className="navbar-brand d-flex align-items-center" to="/main">
                    <FontAwesomeIcon
                        icon={faBook}
                        size="2x"
                        style={{ marginRight: "10px", color: "#ffffffff" }}
                    />
                    <span className="fw-bold fs-4">DevDiary</span>
                </Link>

                {/* Mobile Toggle */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarCollapse"
                    aria-controls="navbarCollapse"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon" />
                </button>

                {/* Nav Links */}
                <div className="collapse navbar-collapse" id="navbarCollapse">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                        {navItems.map((item) => (
                            <li className="nav-item" key={item.name}>
                                <Link
                                    to={item.path}
                                    className={`nav-link ${location.pathname === item.path ? "active text-info" : "text-white"
                                        }`}
                                    style={{ transition: "0.3s" }}
                                    onMouseOver={(e) => (e.target.style.color = "#0dcaf0")}
                                    onMouseOut={(e) =>
                                    (e.target.style.color =
                                        location.pathname === item.path ? "#0dcaf0" : "white")
                                    }
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}

                        {/* Auth Buttons */}
                        <li className="nav-item ms-3 d-flex align-items-center">
                            {isLoggedIn() ? (
                                <>
                                    <Link className="btn btn-outline-light me-2" to="/profile/">
                                        Profile
                                    </Link>
                                    <Link className="btn btn-outline-light me-2" to="/dashboard/">
                                        Dashboard
                                    </Link>
                                    <Link className="btn btn-danger" onClick={() => { logout() }} to="/">
                                        Logout
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <Link className="btn btn-success me-2" to="/register/">
                                        Register
                                    </Link>
                                    <Link className="btn btn-success" to="/login/">
                                        Login
                                    </Link>
                                </>
                            )}
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    );
}

export default Header;

import { Outlet, Link } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container-fluid px-4">

          {/* LOGO */}
          <Link className="navbar-brand" to="/">
            <img
              src={require("../img/logot.png")}
              className="img-fluid"
              style={{ width: "160px" }}
              alt="logo"
            />
          </Link>

          {/* TOGGLER */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapsibleNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* MENU */}
          <div className="collapse navbar-collapse" id="collapsibleNavbar">
            <ul className="navbar-nav ms-auto text-center align-items-lg-center">

              <li className="nav-item">
                <Link className="nav-link text-light hv1" to="/">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link text-light hv1 ms-lg-4" to="about">
                  About us
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link text-light hv1 ms-lg-4" to="Tours">
                  Tours
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link text-light hv1 ms-lg-4" to="Reviews">
                  Reviews
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link text-light hv1 ms-lg-4" to="Contact">
                  Contact
                </Link>
              </li>

              {/* PHONE */}
              <li className="nav-item mt-3 mt-lg-0 ms-lg-4">
                <span className="text-light fw-bold">
                  📞 123-456-7890
                </span>
              </li>

            </ul>
          </div>
        </div>
      </nav>

      {/* CONTENT */}
      <div style={{ marginTop: "90px" }}>
        <Outlet />
      </div>
    </>
  );
};

export default Layout;

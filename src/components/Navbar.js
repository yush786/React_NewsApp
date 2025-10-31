import React, { Component } from 'react'
import { Link } from 'react-router';


export class Navbar extends Component {
  

  render() {
    return (
      <div>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <div className="container-fluid">
            <Link className="navbar-brand" to="/">
              <h2>NewsMonkey</h2>
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="/">
                    <h4>Home</h4>
                  </a>
                </li>
               
                <li className="nav-item">
                  <Link className="nav-link" to="/business">
                    <h4>Business</h4>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/entertainment">
                    <h4>Entertainment</h4>
                  </Link>
                </li>
                {/* <li className="nav-item">
                  <Link className="nav-link" to="/general">
                    <h4>General</h4>
                  </Link>
                </li> */}
                <li className="nav-item">
                  <Link className="nav-link" to="/health">
                    <h4>Health</h4>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/science">
                    <h4>Science</h4>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/sports">
                    <h4>Sports</h4>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/technology">
                    <h4>Technology</h4>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    );
  }
}

export default Navbar

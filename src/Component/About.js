import React from 'react'

function About() {
  return (
    <>
            <div className="container-fluid b1 z-1">
        <div className="container p-5">
          <h1 className="ff1 fs80 text-white mt-50">About Us</h1>
        </div>
      </div>

      <div className="container-fluid bg-2">
        <div className="container p-5 ">
          <p className="fs40 ff2 mt-5 gr">a few words about</p>
          <h1 className="fs80 ff1 mt-3 gr">Who We Are</h1>
          <p className="mt-3 col-md-10 fs-5 gr">
            Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin,
            lorem quis bibendum auctor, nisi elit consequat ipsum, nec sagittis
            sem nibh id elit.
          </p>
          <div className="row">
            <div className="col-md-6 ">
              <img
                src={require("../img/travel-img-01.jpg")}
                className="img-fluid mt-3"
              />
            </div>

            <div className="col-md-6">
              <p className="p-5 mt-5 fs-5">
                Proin gravida nibh vel velit auctor aliquet. Aenean
                sollicitudin, lorem quis bibendum auctor, nisi elit consequat
                ipsum, nec sagittis sem nibh id elit. Duis sed odio sit amet
                nibh vulputate cursus a sit amet mauris. Morbi accumsan ipsum
                velit. Nam nec tellus a odio tincidunt auctor a ornare odio.
              </p>

              <p className="p-5 mt-3 fs-5">
                Sed non mauris vitae erat consequat auctor eu in elit. Class
                aptent taciti sociosqu ad litora torquent per conubia nostra,
                per inceptos himenaeos. Mauris erat justo. Nullam ac urna eu
                felis dapibus condimentum sit amet a augue. Sed non neque elit.
                Sed ut imperdiet nisi. Proin condimentum fermentum nunc mauris
                morbi accumsan ipsum velit. Nam nec tellus.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid b2 p-0" style={{ "margin-top": "100px" }}>
        <div className="container-fluid b2w pt-1 pb-5">
          <div
            className="col-md-9 mx-auto bg-aquamarine p-5"
            style={{ "margin-top": "-100px" }}>
            <p className="fs20 ff2 mt-5 text-white  mt-5">we hope you share our</p>
            <h1 className="ff1 fs80 mt-3 text-white ">Mission & Vision</h1>
            <p className="text-white mt-5 fw-bold">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>

            <p className="text-white mt-5 fw-bold">
              Sed non mauris vitae erat consequat auctor eu in elit. Class
              aptent taciti sociosqu ad litora torquent per conubia nostra, per
              inceptos himenaeos. Mauris in erat justo. Nullam ac urna eu felis
              dapibus condimentum sit amet a augue. Sed non neque elit. Sed ut
              imperdiet nisi. Proin condimentum fermentum nunc.
            </p>

            <p className="text-white mt-5 fw-bold">
              <em>
                Proin avida nibh vel velit auctor aliquet. Aenean sollicitudin,
                lorem quis bibendum auctor, nisi elit consequat ipsum, nec
                sagittis sem nibh id elit.
              </em>
            </p>
          </div>
        </div>
      </div>

      <div className="container p-4">
        <div className="row">
          <div className="col-md-3">
            <div className="col-md-12 text-center">
              <i class="fa-solid fa-award fs-3 clg mt-5"></i>
              <h2 className="fs20 ff1 mt-4">Affordable Travels</h2>
              <p>Aliqua vivamus laoreet eveniet, laoreet.</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="col-md-12 text-center">
              <i class="fa-regular fa-clock fs-3 clg mt-5"></i>
              <h2 className="fs20 ff1 mt-4">Affordable Travels</h2>
              <p>Aliqua vivamus laoreet eveniet, laoreet.</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="col-md-12 text-center">
              <i class="fa-solid fa-percent fs-3 clg mt-5"></i>
              <h2 className="fs20 ff1 mt-4">Affordable Travels</h2>
              <p>Aliqua vivamus laoreet eveniet, laoreet.</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="col-md-12 text-center">
              <i class="fa-solid fa-headset fs-3 clg mt-5"></i>
              <h2 className="fs20 ff1 mt-4">Affordable Travels</h2>
              <p>Aliqua vivamus laoreet eveniet, laoreet.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer container-fluid align-content-center">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            <p className="text-white">Copyright © 2025 Travel Agency</p>
                        </div>
                        <div className="col-md-6 text-white text-end">
                            <a href="" className='ms-4'>Home</a>
                            <a href="" className='ms-4'>About us</a>
                            <a href="" className='ms-4'>Tours</a>
                            <a href="" className='ms-4'>Reviews</a>
                            <a href="" className='ms-4'>Contact</a>
                        </div>
                    </div>
                </div>
            </div>
    </>
  )
}

export default About

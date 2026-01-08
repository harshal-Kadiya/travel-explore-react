import React from 'react'

function Tours() {
  return (
    <>

      <div className="container-fluid b3 p-0" id='tours'>
        <div className="container-fluid d-flex justify-content-center">
          <div className="container p-5 position-absolute z-2">
            <h1 className="fs80 ff1 text-white mt-50">Tours</h1>
          </div>
        </div>
      </div>

      <div className="container-fluid bg-2 py-5">
        <div className="container">
          <div className="row p-5">
            <h1 className="fs80 ff1 p-5 bl">Top Destinations</h1>
            <div className="col-md-4">
              <div className="col-md-12">
                <img
                  src={require("../img/travel-img-07.jpg")}
                  className="img-fluid"
                />
                <h3 className=" fs20 ff2 mt-5 bl">Maldives</h3>
                <div className="dk-2 mt-4"></div>
                <h5 className="ff1 mt-4 fs-2 bl">Sunny Ari Atoll</h5>
                <p className="mt-3 bl">
                  <u>
                    <em>$2350.00</em>
                  </u>
                </p>
                <p className="fs-5">
                  Proin gravida nibh vel velit auctor aliquet. Aenean
                  sollicitudin, lorem quis bibendum auctor.
                </p>
                <button className='bt3 mt-5'>VIEW DETAILS
                  <i class="fa-solid fa-circle-right ms-2"></i></button>
              </div>
            </div>
            <div className="col-md-4">
              <div className="col-md-12">
                <img
                  src={require("../img/travel-img-06.jpg")}
                  className="img-fluid"
                />
                <h3 className=" fs20 ff2 mt-5 bl">England</h3>
                <div className="dk-2 mt-4"></div>
                <h5 className="ff1 mt-4 fs-2 bl">Majestic Big Ben</h5>
                <p className="mt-3 bl">
                  <u>
                    <em>$1635.00</em>
                  </u>
                </p>
                <p className="fs-5">
                  Proin gravida nibh vel velit auctor aliquet. Aenean
                  sollicitudin, lorem quis bibendum auctor.
                </p>
                <button className='bt3 mt-5'>VIEW DETAILS
                  <i class="fa-solid fa-circle-right ms-2"></i></button>
              </div>
            </div>
            <div className="col-md-4">
              <div className="col-md-12">
                <img
                  src={require("../img/travel-img-08.jpg")}
                  className="img-fluid"
                />
                <h3 className="fs20 ff2 mt-5 bl">Italy</h3>
                <div className="dk-2 mt-4"></div>
                <h5 className="ff1 mt-4 fs-2 bl">Discover Venice</h5>
                <p className="mt-3 bl">
                  <u>
                    <em>$1550.00</em>
                  </u>
                </p>
                <p className="fs-5">
                  Proin gravida nibh vel velit auctor aliquet. Aenean
                  sollicitudin, lorem quis bibendum auctor.
                </p>
                <button className='bt3 mt-5'>VIEW DETAILS
                  <i class="fa-solid fa-circle-right ms-2"></i></button>
              </div>
            </div>

            <div className="col-md-4 mt-50">
              <div className="col-md-12">
                <img
                  src={require("../img/travel-img-04.jpg")}
                  className="img-fluid"
                />
                <h3 className="fs20 ff2 mt-5 bl">Turky</h3>
                <div className="dk-2 mt-4"></div>
                <h5 className="ff1 mt-4 fs-2 bl">Historical Istanbul</h5>
                <p className="mt-3 bl">
                  <u>
                    <em>$1250.00</em>
                  </u>
                </p>
                <p className="fs-5">
                  Proin gravida nibh vel velit auctor aliquet. Aenean
                  sollicitudin, lorem quis bibendum auctor.
                </p>
                <button className='bt3 mt-5'>VIEW DETAILS
                  <i class="fa-solid fa-circle-right ms-2"></i></button>
              </div>
            </div>

            <div className="col-md-4 mt-50">
              <div className="col-md-12">
                <img
                  src={require("../img/tours-13-free-img.jpg")}
                  className="img-fluid"
                />
                <h3 className="fs20 ff2 mt-5 bl">France</h3>
                <div className="dk-2 mt-4"></div>
                <h5 className="ff1 mt-4 fs-2 bl">Amazing Eiffel Tower</h5>
                <p className="mt-3 bl">
                  <u>
                    <em>$2350.00</em>
                  </u>
                </p>
                <p className="fs-5">
                  Proin gravida nibh vel velit auctor aliquet. Aenean
                  sollicitudin, lorem quis bibendum auctor.
                </p>
                <button className='bt3 mt-5'>VIEW DETAILS
                  <i class="fa-solid fa-circle-right ms-2"></i></button>
              </div>
            </div>
            <div className="col-md-4 mt-50">
              <div className="col-md-12">
                <img
                  src={require("../img/travel-img-05.jpg")}
                  className="img-fluid"
                />
                <h3 className="ff2 fs20 mt-5 bl">Switzerland</h3>
                <div className="dk-2 mt-4"></div>
                <h5 className="ff1 mt-4 fs-2 bl">Faithful Swiss Alps</h5>
                <p className="mt-3 bl">
                  <u>
                    <em>$1425.00</em>
                  </u>
                </p>
                <p className="fs-5">
                  Proin gravida nibh vel velit auctor aliquet. Aenean
                  sollicitudin, lorem quis bibendum auctor.
                </p>
                <button className='bt3 mt-5'>VIEW DETAILS
                  <i class="fa-solid fa-circle-right ms-2"></i></button>
              </div>
            </div>

            <div className="col-md-4 mt-50">
              <div className="col-md-12">
                <img
                  src={require("../img/travel-img-02.jpg")}
                  className="img-fluid"
                />
                <h3 className="ff2 fs20 mt-5 bl">Spain</h3>
                <div className="dk-2 mt-4"></div>
                <h5 className="ff1 mt-4 fs-2 bl">Elegant Madrid</h5>
                <p className="mt-3 bl">
                  <u>
                    <em>$1350.00</em>
                  </u>
                </p>
                <p className="fs-5">
                  Proin gravida nibh vel velit auctor aliquet. Aenean
                  sollicitudin, lorem quis bibendum auctor.
                </p>
                <button className='bt3 mt-5'>VIEW DETAILS
                  <i class="fa-solid fa-circle-right ms-2"></i></button>
              </div>
            </div>

            <div className="col-md-4 mt-50">
              <div className="col-md-12">
                <img
                  src={require("../img/travel-img-03.jpg")}
                  className="img-fluid"
                />
                <h3 className="ff2 fs20 mt-5 bl">Spain</h3>
                <div className="dk-2 mt-4"></div>
                <h5 className="ff1 mt-4 fs-2 bl">Brave Barcelona
                </h5>
                <p className="mt-3 bl">
                  <u>
                    <em>$1350.00</em>
                  </u>
                </p>
                <p className="fs-5">
                  Proin gravida nibh vel velit auctor aliquet. Aenean
                  sollicitudin, lorem quis bibendum auctor.
                </p>
                <button className='bt3 mt-5'>VIEW DETAILS
                  <i class="fa-solid fa-circle-right ms-2"></i></button>
              </div>
            </div>

            <div className="col-md-4 mt-50">
              <div className="col-md-12">
                <img
                  src={require("../img/tours-17-free-img.jpg")}
                  className="img-fluid"
                />
                <h3 className="fs20 ff2 mt-5 bl">Brazil</h3>
                <div className="dk-2 mt-4"></div>
                <h5 className="ff1 mt-4 fs-2 bl">Tall Rio de Janeiro</h5>
                <p className="mt-3 bl">
                  <u>
                    <em>$2150.00</em>
                  </u>
                </p>
                <p className="fs-5">
                  Proin gravida nibh vel velit auctor aliquet. Aenean
                  sollicitudin, lorem quis bibendum auctor.
                </p>
                <button className='bt3 mt-5'>VIEW DETAILS
                  <i class="fa-solid fa-circle-right ms-2"></i></button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="zeb container-fluid align-content-center">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <p className="text-white">Copyright © 2025 Travel Agency</p>
            </div>
            <div className="col-md-6 text-white text-end">
              <a href="">Home</a>
              <a href="">About us</a>
              <a href="">Tours</a>
              <a href="">Reviews</a>
              <a href="">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Tours

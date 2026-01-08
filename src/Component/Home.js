import React from 'react'

function Home() {
    return (
        <>
            <div className="container-fluid banner" id="home">
                <div className="bannerlg d-flex align-items-center">
                    <div className="content-wrapper">
                        <p className='fs100 fw-bold ff1 ml260 text-light'>Travel & Explore</p>
                        <p className='fs100 fw-bold ff1 ml260 text-light'>the World</p>

                        <p className='text-light ml260 mt-5 fs-5'>Click edit button to change this text. Lorem ipsum dolor</p>
                        <p className='text-light ml260 fs-5'>sit amet, consectetur adipiscing elit.</p>

                        <button className='bt1 mt-5'>BOOK MY TOOR
                            <i class="fa-solid fa-circle-right ms-2"></i></button>
                    </div>
                </div>
            </div>


            <div className="container-fluid bgw">
                <div className='container-fluid row position-absolute z-2'>

                    <div className="row">
                        <div className="col-md-1"></div>
                        <div className="col-md-5">
                            <p className="ff2 fs40 ms-4 mt-5">our most</p>
                            <h1 className="fs80 ff1 ms-4">Popular Tours</h1>
                            <a href="#">
                                <button className='bt2 mt-5'> <i class="fa-solid fa-circle-right me-2"></i>
                                    VIEW ALL TOURS
                                </button>
                            </a>
                        </div>

                        <div className="col-md-6">
                            <div className="row">
                                <div className="col-md-3">
                                    <div className="col-md-12 col-12 img1">
                                        <div className=" hv z-2 p-3">
                                            <h3 className="text-white ff2 f mt-5">Maldives</h3>
                                            <div className="dk mt-4"></div>
                                            <h5 className="fs20 ff1 text-white mt-4 f">Sunny Ari Atoll</h5>
                                            <p className="text-white f">
                                                <em>$2350.00</em>
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-md-3">
                                    <div className="col-md-12 col-12 img2">
                                        <div className=" hv z-2 p-3">
                                            <h3 className="text-white ff2 mt-5 f">England</h3>
                                            <div className="dk mt-4"></div>
                                            <h5 className="fs20 ff1 text-white mt-4 f">Majestic Big Ben</h5>
                                            <p className="text-white f">
                                                <em>$1635.00</em>
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-md-3">
                                    <div className="col-md-12 col-12 img3">
                                        <div className=" hv z-2 p-3">
                                            <h3 className="text-white ff2 mt-5 f">Italy</h3>
                                            <div className="dk mt-4"></div>
                                            <h5 className="fs20 ff1 text-white mt-4 f">Discover Venice</h5>
                                            <p className="text-white f">
                                                <em>$1550.00</em>
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-md-3">
                                    <div className="col-md-12 col-12 img4">
                                        <div className=" hv z-2 p-3">
                                            <h3 className="text-white ff2 mt-5 f">Turkey</h3>
                                            <div className="dk mt-4"></div>
                                            <h5 className="fs20 ff1 text-white mt-4 f">
                                                Historical Istanbul
                                            </h5>
                                            <p className="text-white f">
                                                <em>$1295.00</em>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="container mt170">
                        <div className="row">
                            <div className="col-md-6">
                                <img src={require('../img/about.jpg')} className='img-fluid ml165 w70' />
                            </div>
                            <div className="col-md-6 mt-5">
                                <p className="fs20 ff2 ps-5">a few words</p>
                                <h1 className="fs80 ff1 ps-5">About Us</h1>
                                <p className="ps-5 col-10 col-md-8">
                                    Proin gravida nibh vel velit auctor aliquet. Aenean
                                    sollicitudin, lorem quis bibendum auctor, nisi elit consequat
                                    ipsum, nec sagittis sem nibh id elit. Duis sed odio sit amet
                                    nibh vulputate cursus a sit amet mauris. Morbi accumsan ipsum
                                    velit. Nam nec tellus a odio tincidunt auctor a ornare odio.
                                </p>
                                <a href="#"><button className='bt2 mt-5 ms-4'> <i class="fa-solid fa-circle-right me-2"></i>
                                    VIEW ALL TOURS
                                </button></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



            <div className="container-fluid review">
                <div className="container position-relative z-2 p-3">
                    <div className="text-center mt-5">
                        <p className="fs-3 ff2 text-white">our customers love us</p>
                        <h1 className="fs80 ff1 text-white mt-4">Latest Reviews</h1>
                    </div>
                    <div className="row mt-5">
                        <div className="col-md-4">
                            <div className="col-md-12 bk p-3">
                                <i class="fa-solid fa-quote-left px-5 text-light position-absolute z1 fs100"></i>

                                <p className="text-white fs20 align-content-center px-5 mt-5">
                                    <em>
                                        ” Aenean sollicitudin, quis auctor, nisi elit consequat
                                        ipsum, nec sagittis sem nibh id elit. Duis sed odio. “
                                    </em>
                                </p>
                                <i class="fa-solid fa-star text-warning ms-5 mt-5"></i>
                                <i class="fa-solid fa-star text-warning ms-1"></i>
                                <i class="fa-solid fa-star text-warning ms-1"></i>
                                <i class="fa-solid fa-star text-warning ms-1"></i>
                                <i class="fa-solid fa-star text-warning ms-1"></i>
                                <p className="ff2 fs40 text-white ms-5 mt-4">Lauren Munoz</p>
                            </div>
                        </div>

                        <div className="col-md-8">
                            <div className="col-md-12 bk-2 p-3">
                                <i class="fa-solid fa-quote-left px-5 text-light fs100 position-absolute z1"></i>
                                <p className="text-white fs20 align-content-center px-5 mt-5">
                                    <em>
                                        “Proin gravida nibh vel velit auctor aliquet. Aenean
                                        sollicitudin, lorem quis auctor, nisi elit consequat ipsum,
                                        nec sagittis sem nibh id elit. Duis sed odio amet nibh
                                        cursus a sit amet mauris.”
                                    </em>
                                </p>
                                <i class="fa-solid fa-star text-warning ms-5 mt-5"></i>
                                <i class="fa-solid fa-star text-warning ms-1"></i>
                                <i class="fa-solid fa-star text-warning ms-1"></i>
                                <i class="fa-solid fa-star text-warning ms-1"></i>
                                <i class="fa-solid fa-star-half-stroke text-warning"></i>

                                <p className="fs40 ff2 text-white ms-5 mt-4">Ronald Snyder</p>
                            </div>
                        </div>

                        <div className="col-md-8 mt-4">
                            <div className="col-md-12 bk-3 p-3">
                                <i class="fa-solid fa-quote-left px-5 text-light fs100 position-absolute z1"></i>

                                <p className="text-white fs20 align-content-center px-5 mt-5">
                                    <em>
                                        “Proin gravida nibh vel velit auctor aliquet. Aenean
                                        sollicitudin, lorem quis auctor, nisi elit consequat ipsum,
                                        nec sagittis sem nibh id elit. Duis sed odio amet nibh
                                        cursus a sit amet mauris.”
                                    </em>
                                </p>
                                <i class="fa-solid fa-star text-warning ms-5 mt-5"></i>
                                <i class="fa-solid fa-star text-warning ms-1"></i>
                                <i class="fa-solid fa-star text-warning ms-1"></i>
                                <i class="fa-solid fa-star text-warning ms-1"></i>
                                <i class="fa-solid fa-star-half-stroke text-warning"></i>
                                <p className="fm-2 text-white ms-5 mt-4">Jessica Hawkins</p>
                            </div>
                        </div>

                        <div className="col-md-4 mt-4">
                            <div className="col-md-12 bk-4 p-3">
                                <i class="fa-solid fa-quote-left px-5 fs100 position-absolute z1"></i>

                                <p className="fs20 align-content-center px-5 mt-5">
                                    <em>
                                        ” Aenean sollicitudin, quis auctor, nisi elit consequat
                                        ipsum, nec sagittis sem nibh id elit. Duis sed odio. “
                                    </em>
                                </p>
                                <i class="fa-solid fa-star text-warning ms-5 mt-5"></i>
                                <i class="fa-solid fa-star text-warning ms-1"></i>
                                <i class="fa-solid fa-star text-warning ms-1"></i>
                                <i class="fa-solid fa-star text-warning ms-1"></i>
                                <i class="fa-solid fa-star text-warning ms-1"></i>
                                <p className="fm-2 ms-5 mt-4">Sean West</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



            <div className='container-fluid offers'>
                <p className='ff2 fs-1 text-center pt-5'>our trending</p>
                <p className='display-2 fw-bold ff1 text-center'>Best Offers</p>
                <span className='text-center ff1 fs-5 d-block'>Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auctor, nisi elit</span>

                <p className='text-center ff1 fs-5'>consequat ipsum, nec sagittis sem nibh id elit.  </p>
                <div className='col-md-2 col-5 mx-auto'>
                    <button className='bt2 mt-5 justify-content-center '> <i class="fa-solid fa-circle-right me-2"></i>
                        VIEW ALL TOURS
                    </button>
                </div>
                <div className="p-5">
                    <div className="col-md-12">
                        <div className="row">
                            <div className="col-md-3">
                                <div className="col-md-12 t1 mt-5">
                                    <div className="col-md-12 bggs h-100">
                                        <div className=" hv z-1">
                                            <h3 className="text-white ff2 pt-5 ps-5">France</h3>
                                            <div className="dk mt-4 ms-5"></div>
                                            <h5 className="ff1 fs30 text-white mt-4 ps-5">
                                                Amazing Eiffel Tower
                                            </h5>
                                            <p className="text-white mt-4 ps-5">
                                                <ins>
                                                    <em>$ 1250.00</em>
                                                </ins>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-3">
                                <div className="col-md-12 t2 mt-5">
                                    <div className="col-md-12 bggs h-100">
                                        <div className=" hv z-1">
                                            <h3 className="text-white ff2 pt-5 ps-5">Switzerland</h3>
                                            <div className="dk mt-4 ms-5"></div>
                                            <h5 className="ff1 fs30 text-white mt-4 ps-5">
                                                Faithful Swiss Alps
                                            </h5>
                                            <p className="text-white mt-4 ps-5">
                                                <ins>
                                                    <em>$ 2345.00</em>
                                                </ins>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-3">
                                <div className="col-md-12 t3 mt-5">
                                    <div className="col-md-12 bggs h-100">
                                        <div className=" hv z-1">
                                            <h3 className="text-white ff2 pt-5 ps-5">Spain</h3>
                                            <div className="dk mt-4 ms-5"></div>
                                            <h5 className="fs30 ff1 text-white mt-4 ps-5">
                                                Elegant Madrid
                                            </h5>
                                            <p className="text-white mt-4 ps-5">
                                                <ins>
                                                    <em>$ 1425.00</em>
                                                </ins>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-3">
                                <div className="col-md-12 t4 mt-5">
                                    <div className="col-md-12 bggs h-100">
                                        <div className=" hv z-1">
                                            <h3 className="text-white ff2 pt-5 ps-5">Brazil</h3>
                                            <div className="dk mt-4 ms-5"></div>
                                            <h5 className="ff1 fs30 text-white mt-4 ps-5">
                                                Rio de Janeiro
                                            </h5>
                                            <p className="text-white mt-4 ps-5">
                                                <ins>
                                                    <em>$ 2150.00</em>
                                                </ins>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <p className="ff2 fs30 text-center">our travelling</p>
                <h1 className="ff1 fs80 mt-3 text-center">Partners</h1>

                <div className="container mt-5">
                    <div className="row justify-content-center align-items-center g-4">

                        <div className="col-6 col-sm-4 col-md-2 text-center">
                            <img src={require("../img/f1.png")} className="img-fluid" alt="partner" />
                        </div>

                        <div className="col-6 col-sm-4 col-md-2 text-center">
                            <img src={require("../img/f2.png")} className="img-fluid" alt="partner" />
                        </div>

                        <div className="col-6 col-sm-4 col-md-2 text-center">
                            <img src={require("../img/f3.png")} className="img-fluid" alt="partner" />
                        </div>

                        <div className="col-6 col-sm-4 col-md-2 text-center">
                            <img src={require("../img/f4.png")} className="img-fluid" alt="partner" />
                        </div>

                        <div className="col-6 col-sm-4 col-md-2 text-center">
                            <img src={require("../img/f5.png")} className="img-fluid" alt="partner" />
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

export default Home

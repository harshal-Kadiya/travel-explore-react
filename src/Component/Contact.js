import React from 'react'

function Contact() {
  return (
    <>
      <div className="container-fluid b5 p-0" id='contact'>
        <div className="container-fluid d-flex justify-content-center">
          <div className="container p-5 position-absolute z-2">
            <h1 className="fs80 ff1 text-white mt-50">Contact</h1>
          </div>
        </div>
      </div>

      <div className="container-fluid bg-2 pt-1 py-5">
        <div className="container  p-5">
          <h1 className="mt-5">Start Your Journey</h1>
          <div className="row mt-5">
            <div className="col-md-6">
              <h1 className='ff1 fs-2'>Contact or Visit Us</h1>
              <p className='col-8'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
              <div><i class="fa-solid fa-location-dot mt-4 clg"></i><span className='ms-4'>2 Fifth Avenue, New York, NY10160</span></div>
              <div>
                <i class="fa-regular fa-envelope clg mt-4"></i>
                <span className='ms-4'>
                  contact@hello.com</span>
              </div>
              <div>
                <i class="fa-solid fa-phone mt-4 clg"></i>
                <span className='ms-4'>1-090-1122-6789</span>
              </div>

              <p className='fs40 ff2 mt-5'>Let`s keep in touch!</p>

              <button className='border-0 ms-4 hv-2'><i class="fa-brands fa-facebook-f"></i></button>
              <button className='border-0 ms-4 hv-2'><i class="fa-brands fa-twitter"></i></button>
              <button className='border-0 ms-4 hv-2'><i class="fa-brands fa-google-plus-g"></i></button>
              <button className='border-0 ms-4 hv-2'><i class="fa-brands fa-instagram"></i></button>
            </div>
            <div className="col-md-6">
              <form action="">
                <input type="text" name="" id="" placeholder='Name' className='w-100 hh p-3' />
                <input type="text" name="" id="" placeholder='Emial' className='w-100 hh p-3 mt-4' />
                <input type="text" name="" id="" placeholder='Subject' className='w-100 hh p-3 mt-4' />
                <textarea name="" id="" placeholder='Message' className='mt-4 p-3 w-100 hhh'></textarea>
                <button className="bt3 mt-3">
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid">
        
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

export default Contact

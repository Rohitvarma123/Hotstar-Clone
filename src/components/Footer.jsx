import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <div>
      <div className='footer'>

        <div>
          <h3>Company</h3>
          <a href="https://www.hotstar.com/">
            <h4>About us</h4>
          </a>
          <a href="https://careers.jio.com/">
            <h4>Careers</h4>
          </a>

          <p style={{ marginTop: "20px" }}>
            &copy;2023 STAR. All rights reserved
          </p>

          <a href="https://www.hotstar.com/">
            <p>Terms of Use &nbsp; Privacy Policy &nbsp; FAQ</p>
          </a>
        </div>

        <div>
          <h3>View website in</h3>
          <a href="https://www.hotstar.com/">
            <h4>English</h4>
          </a>
        </div>

        <div>
          <h3>Need help?</h3>
          <a href="https://help.hotstar.com/">
            <h4>Visit Help center</h4>
          </a>
          <a href="https://www.hotstar.com/">
            <h4>Share feedback</h4>
          </a>
        </div>

        <div>
          <h3 style={{ textAlign: "center" }}>Connect with Us</h3>

          <div className='ic'>
            <a href="https://www.facebook.com/" aria-label="Facebook">
              <i className="fa-brands fa-facebook"></i>
            </a>

            <a href="https://twitter.com/" aria-label="Twitter">
              <i className="fa-brands fa-twitter"></i>
            </a>
          </div>

          <div className='emg'>
            <img
              src="https://o.remove.bg/downloads/6da3e562-e93e-46f4-bfa3-b9efd2809260/png-clipart-google-play-app-store-apple-apple-text-rectangle-removebg-preview.png"
              alt="App store"
            />
          </div>
        </div>

      </div>
    </div>
  )
}

export default Footer

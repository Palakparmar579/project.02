import React from 'react'

const Email = () => {
  return (
    <div>
      <div className='loginBox'>
        <center>
        <div className='login-content'>
            <img  style ={{height:"150px",marginLeft:"55px",marginTop:"30px"}}src="https://discoverpilgrim.com/cdn/shop/files/Screenshot_2023-09-12_at_8.45.47_AM.png?v=1750883300"></img>
            <label className='email-label'>Enter Email Id</label>
            <br></br>
            <div class="form-group">
    <input type="text" id="phone" class="form-input" placeholder="+91" required />
    <label for="phone" class="form-label">Email Id</label>
  </div>
            <button className='email-btn'>Next</button>
            <p className='login-para'>*By signing in you agree to our Terms & Conditions</p>
        </div>
        </center>
      </div>
    </div>
  )
}

export default Email

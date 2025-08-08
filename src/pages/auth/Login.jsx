

const Login = () => {
  return (
    <div className="flex justify-between h-[100vh] ">
      <div className="w-[50%] login-bg flex flex-col items-center justify-center">
      <p className="text-[14px] font-normal text-white">INSPIRED BY THE FUTURE: </p>
        <h1 className="text-[#FFFFFF] text-[36px] font-bold">THE VISION UI DASHBOARD</h1>
      </div>
      <div className="w-[50%] flex flex-col justify-center pl-[103px] bg-[#090D2E]"><div>
        <h3 className="text-[#FFFFFF] text-[22px] font-bold mb-[7px]">Nice to see you!</h3>
        <p className="text-[14px] font-normal text-[#A0AEC0] mb-[20px]">Enter your email and password to sign in</p>
        
        <form className="w-[350px]" autoComplete="off">
        <label>
          <p className="text-[14px] font-normal text-[#A0AEC0] mb-[4px]">Email</p>
          <input className="mb-[30px] w-full py-[14px] pl-[20px] border-[2px] border-[#FFFFFF] outline-none rounded-[20px] placeholder:text-white text-white " type="email" name="email" placeholder="Your email adress" />
        </label>

        </form>
        <form className="w-[350px]" autoComplete="off">
        <label>
          <p className="text-[14px] font-normal text-[#A0AEC0] mb-[4px]">Password</p>
          <input className="mb-[25px] w-full py-[14px] pl-[20px] border-[2px] border-[#FFFFFF] outline-none rounded-[20px] placeholder:text-white text-white" type="email" name="email" placeholder="Your password" />
        </label>
        </form>
        <button className="w-[350px] h-[45px]  bg-[#0075FF] rounded-[20px] text-white">SIGN IN</button>
      </div>
      </div>
      
    </div>
  )
}

export default Login


const Login = () => {
  return (
    <div className='flex flex-col items-center justify-center min-w-96 mx-auto'>
        <div  className='w-full p-6 rounded-xl shadow-xl bg-slate-800/60 backdrop-blur-md border border-slate-700'>'>
            <h1 className='text-3xl font-semibold text-center text-gray-300'>Login
              <span className="text-green-500">ChatApp</span>
            </h1>
            <form>
              <div>
                <label className='label p-2'>
                <span className="!text-white label-text">Username : </span>
                </label>
                <input type="text" placeholder=" Enter Username" className="w-full input input-bordered h-10 hover:bg-gray-300 " />
              </div>
              <div>
                 <label className='label p-2'>
                <span className="!text-white label-text">Password : </span>
                </label>
                <input type="password" placeholder=" Enter Password" className="w-full input input-bordered h-10 hover:bg-gray-300" />
              </div>
                                <a
                      href="#"
                      className="!text-white no-underline hover:text-blue-300 hover:underline ">
                      Already have an account? Login
                    </a>

              <div>
                <button className="btn btn-block btn-sm mt-2 !text-gray ">Login</button>
              </div>
            </form>
        </div>

    </div>
  )
};
export default Login;


/*  starter code for this files

const Login = () => {
  return (
    <div className='flex flex-col items-center justify-center min-w-96 mx-auto'>
        <div className='w-full p-6 rounded-lg shadow-md bg-slate-900/50 backdrop-blur-xl border border-white/10'>
            <h1 className='text-3xl font-semibold text-center text-gray-300'>Login
              <span className="text-green-500">ChatApp</span>
            </h1>
            <form>
              <div>
                <label className='label p-2'>
                <span className="!text-white label-text">Username : </span>
                </label>
                <input type="text" placeholder=" Enter Username" className="w-full input input-bordered h-10 hover:bg-gray-600" />
              </div>
              <div>
                 <label className='label p-2'>
                <span className="!text-white label-text">Password : </span>
                </label>
                <input type="password" placeholder=" Enter Password" className="w-full input input-bordered h-10 hover:bg-gray-600" />
              </div>
              <a href="#" className="text-blue-500 hover:underline">
                Don't have an account? Register
              </a>

              <div>
                <button className="btn btn-block btn-sm mt-2 !text-gray ">Login</button>
              </div>
            </form>
        </div>

    </div>
  )
};

export default Login;
 */
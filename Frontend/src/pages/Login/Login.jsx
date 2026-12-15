
import { useState } from "react";
import { Link } from "react-router-dom";
import useLogin from "../../hooks/useLogin";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { login, loading } = useLogin();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(username, password);
  };

  return (
    <div className='flex flex-col items-center justify-center min-w-96 mx-auto'>
      <div className='w-full p-6 rounded-xl shadow-xl bg-slate-800/60 backdrop-blur-md border border-slate-700'>

        <h1 className='text-3xl font-semibold text-center text-gray-300'>
          Login
          <span className="text-green-500">ChatApp</span>
        </h1>

        <form onSubmit={handleSubmit}>

          <div>
            <label className='label p-2'>
              <span className="!text-white label-text">Username :</span>
            </label>

            <input
              type="text"
              placeholder="Enter Username"
              className="w-full input input-bordered h-10 hover:bg-gray-300"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div>
            <label className='label p-2'>
              <span className="!text-white label-text">Password :</span>
            </label>

            <input
              type="password"
              placeholder="Enter Password"
              className="w-full input input-bordered h-10 hover:bg-gray-300"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <Link
            to="/signUp"
            className="text-blue-300 hover:text-red-100 hover:underline"
          >
            Don't have an account? SignUp
          </Link>

          <div>
            <button
              type="submit"
              className="btn btn-block btn-sm mt-2 !text-gray"
              disabled={loading}
            >
              {loading ? (
                <span className="loading loading-spinner"></span>
              ) : (
                "Login"
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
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
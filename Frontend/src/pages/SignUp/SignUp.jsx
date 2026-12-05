import GenderCheckbox from "./GenderCheckbox";

const SignUp = () => {
  return (
    <div className="flex flex-col items-center justify-center min-w-96 mx-auto">
      <div className="w-full p-6 rounded-lg shadow-md bg-slate-900/50 backdrop-blur-xl border border-white/10">
        <h1 className="text-3xl font-semibold text-center text-gray-300">
          Signup
          <span className="text-green-500"> ChatApp</span>
        </h1>

        <form>
          <div>
            <label className="label p-2">
              <span className="text-base label-text text-white">Full Name :</span>
            </label>
            <input
              type="text" 
              placeholder="Enter Full Name"
              className="w-full input input-bordered h-10 hover:bg-gray-300"
            />
          </div>

          <div>
            <label className="label p-2">
              <span className="text-base label-text text-white">Username :</span>
            </label>
            <input 
              type="text"
              placeholder="Enter Username"
              className="w-full input input-bordered h-10 hover:bg-gray-300"
            />
          </div>

          <div>
            <label className="label p-2">
              <span className="text-base label-text text-white">Password :</span>
            </label>
            <input 
              type="password"
              placeholder="Enter Password"
              className="w-full input input-bordered h-10 hover:bg-gray-300"
            />
          </div>

          <div>
            <label className="label p-2">
              <span className="text-base label-text text-white ">Confirm Password :</span>
            </label>
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full input input-bordered h-10 hover:bg-gray-300"
            />
          </div>

          <label className="label p-2">
            <span className="text-base label-text text-white">Gender :</span>
          </label>
          <GenderCheckbox />
            <a href="#" className="text-blue-300 hover:text-red-100 hover:underline">
              Already have an account? Login
            </a>
          <div>
            <button className="btn btn-block btn-sm mt-2">Sign Up</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;



// import GenderCheckbox from "./GenderCheckbox";

// const SignUp = () => {
//   return (
//     <div className="flex flex-col items-center justify-center min-w-96 mx-auto">
//       <div className="w-full p-6 rounded-lg shadow-md bg-slate-900/50 backdrop-blur-xl border border-white/10">
//         <h1 className="text-3xl font-semibold text-center text-gray-300">
//           Signup
//           <span className="text-green-500"> ChatApp</span>
//         </h1>

//         <form>
//           <div>
//             <label className="label p-2">
//               <span className="text-base label-text text-white">Full Name :</span>
//             </label>
//             <input
//               type="text" 
//               placeholder="Enter Full Name"
//               className="w-full input input-bordered h-10 hover:bg-gray-300"
//             />
//           </div>

//           <div>
//             <label className="label p-2">
//               <span className="text-base label-text text-white">Username :</span>
//             </label>
//             <input 
//               type="text"
//               placeholder="Enter Username"
//               className="w-full input input-bordered h-10 hover:bg-gray-300"
//             />
//           </div>

//           <div>
//             <label className="label p-2">
//               <span className="text-base label-text text-white">Password :</span>
//             </label>
//             <input 
//               type="password"
//               placeholder="Enter Password"
//               className="w-full input input-bordered h-10 hover:bg-gray-300"
//             />
//           </div>

//           <div>
//             <label className="label p-2">
//               <span className="text-base label-text text-white ">Confirm Password :</span>
//             </label>
//             <input
//               type="password"
//               placeholder="Confirm Password"
//               className="w-full input input-bordered h-10 hover:bg-gray-300"
//             />
//           </div>

//           <label className="label p-2">
//             <span className="text-base label-text text-white">Gender :</span>
//           </label>
//           <GenderCheckbox />
//             <a href="#" className="text-blue-300 hover:text-red-100 hover:underline">
//               Already have an account? Login
//             </a>
//           <div>
//             <button className="btn btn-block btn-sm mt-2">Sign Up</button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default SignUp;
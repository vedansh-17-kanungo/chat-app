
import { BiLogOut } from "react-icons/bi";
import useLogout from "../hooks/userLogout";

const LogoutButton = () => {

    const {loading, logout} = useLogout();

    return (
        <div className='mt-auto'>
            {!loading ? (
                <BiLogOut className='w-6 h-6 text-white cursor-pointer'
                onClick={logout}
                />
            ) : (
                <span className='loading loading-spinner'></span>
            )}
        </div>
    );
};

export default LogoutButton;



// import { BiLogOut } from 'react-icons/bi'

// const LogoutButton = () => {
//   return (
//     <div className='mt-3 pt-3 border-t border-slate-700 flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white'>
//       <BiLogOut className='w-5 h-5' />
//       <span className='text-sm'>Logout</span>
//     </div>
//   );
// };

// export default LogoutButton;
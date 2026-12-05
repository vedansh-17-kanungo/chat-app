import { IoSearchSharp } from 'react-icons/io5'

const Searchinput = () => {
  return (
    <form className='flex items-center gap-2'>
      <input
        type='text'
        placeholder='Search'
        className='w-full input h-9 text-sm rounded-full bg-slate-800/80 text-white placeholder:text-slate-400 border border-slate-700 focus:outline-none focus:border-sky-500'
      />
      <button
        type='submit'
        className='btn btn-circle btn-sm bg-sky-500 hover:bg-sky-600 text-white border-none'
      >
        <IoSearchSharp className='w-4 h-4 outline-none' />
      </button>
    </form>
  );
};

export default Searchinput;


// import { IoSearchSharp } from 'react-icons/io5'

// const Searchinput = () => {
//   return (
//     <form className='flex items-center gap-2'>
//       <input
//         type='text'
//         placeholder='Search'
//         className='w-full input h-9 text-sm rounded-full bg-slate-800/80 text-white placeholder:text-slate-400 border border-slate-700 focus:outline-none focus:border-sky-500'
//       />
//       <button
//         type='submit'
//         className='btn btn-circle btn-sm bg-sky-500 hover:bg-sky-600 text-white border-none'
//       >
//         <IoSearchSharp className='w-4 h-4 outline-none' />
//       </button>
//     </form>
//   );
// };

// export default Searchinput;
import Searchinput from '../Searchinput';
import Conversations from './Conversations';
import LogoutButton from '../LogoutButton';

const Sidebar = () => {
  return (
    <div className='border-r border-slate-700 p-4 flex flex-col w-72'>
      <Searchinput />
      <div className='divider my-2'></div>
      <Conversations />
      <LogoutButton />
    </div>
  );
};

export default Sidebar;



// import Searchinput from '../Searchinput';
// import Conversations from './Conversations';
// import LogoutButton from './LogoutButton';

// const Sidebar = () => {
//   return (
//     <div className='border-r border-slate-700 p-4 flex flex-col w-72'>
//       <Searchinput />
//       <div className='divider my-2'></div>
//       <Conversations />
//       <LogoutButton />
//     </div>
//   );
// };

// export default Sidebar;
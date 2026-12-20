// import {
//   FaUserCircle,
//   FaPhoneAlt,
//   FaVideo,
//   FaSearch,
//   FaEllipsisV,
//   FaArrowLeft,
// } from 'react-icons/fa';
// import Messages from './Messages';
// import MessageInput from './Messageinput';

// const MessageContainer = () => {
//     const noChatSelected = true; // yahan backend se chat select hone ka state aayega
//   return (
//     <div className='md:min-w-[450px] flex flex-col'>
//       {/* Header */}
//       <div className='bg-slate-700 px-4 py-2 mb-2 flex items-center justify-between border-b border-slate-600'>
//         {/* Left: back arrow + avatar + naam */}
//         <div className='flex items-center gap-3'>
//           {/* Back arrow: sirf mobile par dikhega */}
//           <button className='md:hidden text-slate-300 hover:text-sky-400 transition'>
//             <FaArrowLeft className='w-4 h-4' />
//           </button>

//           <div className='avatar online'>
//             <FaUserCircle className='text-sky-400 w-9 h-9' />
//           </div>
//           <div className='flex flex-col'>
//             <span className='text-gray-100 font-bold leading-tight'>John Doe</span>
//             <span className='text-xs text-green-400'>Online</span>
//           </div>
//         </div>

//         {/* Right: search, call, video, menu */}
//         <div className='flex items-center gap-4 text-slate-300'>
//           <button className='hover:text-sky-400 transition'>
//             <FaSearch className='w-4 h-4' />
//           </button>
//           <button className='hover:text-sky-400 transition'>
//             <FaPhoneAlt className='w-4 h-4' />
//           </button>
//           <button className='hover:text-sky-400 transition'>
//             <FaVideo className='w-4 h-4' />
//           </button>
//           <button className='hover:text-sky-400 transition'>
//             <FaEllipsisV className='w-4 h-4' />
//           </button>
//         </div>
//       </div>

//       <Messages />
//       <MessageInput />
//     </div>
//   );
// };

// export default MessageContainer;

// import { TiMessages } from 'react-icons/ti';

// const NoChatSelected = () => {
//   return (
//     <div className='flex items-center justify-center w-full h-full'>
//       <div className='px-4 text-center sm:text-lg md:text-xl text-gray-200 font-semibold flex flex-col items-center gap-2'>
//         <p>Welcome 👋 John Doe ❄</p>
//         <p>Select a chat to start messaging</p>
//         <TiMessages className='text-3xl md:text-6xl text-center' />
//       </div>
//     </div>
//   );
// };

// export default NoChatSelected;

import { useEffect } from "react";
import { TiMessages } from "react-icons/ti";
import useConversation from "../../zustand/useConversation";
import { useAuthContext } from "../../context/AuthContext";
import MessageInput from "./Messageinput";
import Messages from "./Messages";

const NoChatSelected = () => {
  const { authUser } = useAuthContext();

  return (
    <div className="flex items-center justify-center w-full h-full">
      <div className="px-4 text-center sm:text-lg md:text-xl text-gray-200 font-semibold flex flex-col items-center gap-2">
        <p>Welcome 👋 {authUser?.fullName}</p>
        <p>Select a chat to start messaging</p>
        <TiMessages className="text-3xl md:text-6xl text-center" />
      </div>
    </div>
  );
};

const MessageContainer = () => {
  const { selectedConversation, setSelectedConversation } = useConversation();

  useEffect(() => {
    return () => setSelectedConversation(null);
  }, [setSelectedConversation]);

  const profilePic = selectedConversation?._id
    ? `https://api.dicebear.com/9.x/toon-head/svg?seed=${encodeURIComponent(selectedConversation._id)}&backgroundColor=ffffff`
    : "";

  return (
    <div className="md:min-w-[450px] flex flex-col flex-1">
      {!selectedConversation ? (
        <NoChatSelected />
      ) : (
        <>
          <div className="bg-slate-800 px-4 py-2 mb-2 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden">
              <img
                className="w-full h-full bg-white"
                src={profilePic}
                alt="user avatar"
              />
            </div>

            <span className="text-white font-bold">
              {selectedConversation.fullName}
            </span>
          </div>

          <Messages />
          <MessageInput />
        </>
      )}
    </div>
  );
};

export default MessageContainer;

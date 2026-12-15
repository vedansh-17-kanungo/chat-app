import useConversation from "../../zustand/useConversation";
import { useSocketContext } from "../../context/SocketContext";
const Conversation = ({ conversation, emoji, lastidx }) => {
  

  const { setSelectedConversation , selectedConversation } = useConversation();
  const isSelected = selectedConversation?._id === conversation._id;
  const {onlineUsers} = useSocketContext();
const isOnline = onlineUsers.includes(conversation._id)
  return (
    <>
     <div className={`flex items-center gap-2 hover:bg-slate-700/60 cursor-pointer rounded p-2 py-1 ${isSelected ? "bg-slate-700" : ""}`}
     onClick={() => setSelectedConversation(conversation)}> 
        <div className={`avatar ${isOnline ? "online" : ""}`}>
          <div className="w-12 rounded-full">
           <img
  className="bg-white"
  src={`https://api.dicebear.com/9.x/toon-head/svg?seed=${encodeURIComponent(conversation._id)}&backgroundColor=ffffff`}
  alt="avatar"
/>
          </div>
        </div>

        <div className="flex flex-col flex-1 min-w-0">
          <div className="flex gap-3 justify-between items-center">
            <p className='text-gray-200 truncate'>{conversation.fullName}</p>
            <span className="text-xl">{emoji}</span>
          </div>
        </div>
      </div>

      {!lastidx && <div className="divider my-0 py-0 h-1" />}
    </>
  );
};

export default Conversation;





// const Conversation = () => {
//   const isOnline = true; // false karoge to offline avatar dikhega

//   return (
//     <>
//       <div className="flex items-center gap-2 hover:bg-slate-700/60 cursor-pointer rounded p-2 py-1">
//         <div className={`avatar ${isOnline ? "online" : "offline"}`}>
//           <div className="w-12 rounded-full">
//             <img
//               alt="user avatar"
//               src="https://img.daisyui.com/images/profile/demo/gordon@192.webp"
//             />
//           </div>
//         </div>

//         <div className="flex flex-col flex-1">
//           <div className="flex gap-3 justify-between items-center">
//             <p className="font-bold text-gray-200">john doe</p>
//             <span className="text-xl">💀</span>
//           </div>
//         </div>
//       </div>

//       <div className="divider my-0 py-0 h-1" />
//     </>
//   );
// };

// export default Conversation;
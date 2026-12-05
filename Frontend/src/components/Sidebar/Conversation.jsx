const Conversation = () => {
  const isOnline = true; // false karoge to offline avatar dikhega

  return (
    <>
      <div className="flex items-center gap-2 hover:bg-slate-700/60 cursor-pointer rounded p-2 py-1">
        <div className={`avatar ${isOnline ? "online" : "offline"}`}>
          <div className="w-12 rounded-full">
            <img
              alt="user avatar"
              src="https://img.daisyui.com/images/profile/demo/gordon@192.webp"
            />
          </div>
        </div>

        <div className="flex flex-col flex-1 min-w-0">
          <div className="flex gap-3 justify-between items-center">
            <p className='text-gray-200 truncate'>john doe</p>
            <span className="text-xl">💀</span>
          </div>
        </div>
      </div>

      <div className="divider my-0 py-0 h-1" />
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
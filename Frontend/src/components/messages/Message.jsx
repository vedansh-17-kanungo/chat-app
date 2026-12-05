const Message = ({ fromMe = true, text = 'Hi! What is up?', time = '12:42' }) => {
  const chatClass = fromMe ? 'chat-end' : 'chat-start';
  const bubbleBg = fromMe ? 'bg-blue-500' : 'bg-gray-600';
  const iconColor = fromMe ? 'text-sky-400' : 'text-slate-300';

  return (
    <div className={`chat ${chatClass}`}>
      <div className='chat-image avatar'>
        <div className='w-9 rounded-full'>
          <img
            alt='user avatar'
            src='https://cdn0.iconfinder.com/data/icons/communication-line-10/24/account_profile_user_contact_person_avatar_placeholder-512.png'
          />
        </div>
      </div>
      <div className={`chat-bubble text-white ${bubbleBg} pb-2`}>{text}</div>
      <div className='chat-footer text-xs text-gray-300 opacity-80 flex gap-1 items-center mt-1'>
        {time}
      </div>
    </div>
  );
};

export default Message;
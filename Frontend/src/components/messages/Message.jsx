
import { useAuthContext } from '../../context/AuthContext';
import useConversation from '../../zustand/useConversation';

const Message = ({ message }) => {
  const { authUser } = useAuthContext();
  const { selectedConversation } = useConversation();

  const fromMe = message.senderId === authUser._id;
  const chatClass = fromMe ? 'chat-end' : 'chat-start';
  const bubbleBg = fromMe ? 'bg-blue-500' : 'bg-gray-600';

  const profileId = fromMe
    ? authUser?._id
    : selectedConversation?._id;

  const profilePic = `https://api.dicebear.com/9.x/toon-head/svg?seed=${encodeURIComponent(profileId || 'user')}&backgroundColor=ffffff`;

  const time = new Date(message.createdAt).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  const shakeClass = message.shouldShake ? "shake" : ""

  return (
    <div className={`chat ${chatClass}`}>
      <div className='chat-image avatar'>
        <div className='w-9 rounded-full'>
          <img
            className='bg-white'
            alt='user avatar'
            src={profilePic}
          />
        </div>
      </div>
      <div className={`chat-bubble text-white ${bubbleBg} ${shakeClass} pb-2`}>
        {message.message}
      </div>
      <div className='chat-footer text-xs text-gray-300 opacity-80 flex gap-1 items-center mt-1'>
        {time}
      </div>
    </div>
  );
};

export default Message;

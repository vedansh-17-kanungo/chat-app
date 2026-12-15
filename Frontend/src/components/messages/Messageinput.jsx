
import { useState } from "react";
import { FaPaperPlane, FaPaperclip, FaRegSmile } from "react-icons/fa";
import useSendMessage from "../../hooks/useSendMessage";

const MessageInput = () => {
  const [message, setMessage] = useState("");
  const { loading, sendMessage } = useSendMessage();

  const isEmpty = !message.trim();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isEmpty || loading) return;

    const success = await sendMessage(message);

    if (success) {
      setMessage("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="px-4 py-3 border-t border-slate-700 bg-slate-800/60 flex items-center gap-3"
    >
      <button type="button" className="text-slate-400 hover:text-sky-400 transition">
        <FaRegSmile className="w-5 h-5" />
      </button>

      <button type="button" className="text-slate-400 hover:text-sky-400 transition">
        <FaPaperclip className="w-5 h-5" />
      </button>

      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type a message"
        className="flex-1 bg-slate-900/70 text-gray-100 placeholder-slate-500 text-sm rounded-full px-4 py-2.5 border border-slate-700 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition"
      />

      <button
        type="submit"
        disabled={isEmpty || loading}
        className={`w-10 h-10 rounded-full flex items-center justify-center text-white transition ${
          isEmpty || loading
            ? "bg-slate-600 opacity-50 cursor-not-allowed"
            : "bg-sky-500 hover:bg-sky-600"
        }`}
      >
        <FaPaperPlane className="w-4 h-4" />
      </button>
    </form>
  );
};

export default MessageInput;


/* import { useState } from 'react';
import { FaPaperPlane, FaPaperclip, FaRegSmile } from 'react-icons/fa';

const MessageInput = () => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    console.log('send:', message); // baad mein yahan backend call aayega
    setMessage('');
  };

  const isEmpty = !message.trim();

  return (
    <form
      onSubmit={handleSubmit}
      className='px-4 py-3 border-t border-slate-700 bg-slate-800/60 flex items-center gap-3'
    >
      <button type='button' className='text-slate-400 hover:text-sky-400 transition'>
        <FaRegSmile className='w-5 h-5' />
      </button>
      <button type='button' className='text-slate-400 hover:text-sky-400 transition'>
        <FaPaperclip className='w-5 h-5' />
      </button>

      <input
        type='text'
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder='Type a message'
        className='flex-1 bg-slate-900/70 text-gray-100 placeholder-slate-500 text-sm rounded-full px-4 py-2.5 border border-slate-700 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition'
      />

      <button
        type='submit'
        disabled={isEmpty}
        className={`w-10 h-10 rounded-full flex items-center justify-center text-white transition ${
          isEmpty ? 'bg-slate-600 opacity-50 cursor-not-allowed' : 'bg-sky-500 hover:bg-sky-600'
        }`}
      >
        <FaPaperPlane className='w-4 h-4' />
      </button>
    </form>
  );
};

export default MessageInput; */


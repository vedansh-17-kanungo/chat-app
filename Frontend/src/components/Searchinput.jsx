
import { IoSearchSharp } from 'react-icons/io5';
import { useState } from 'react';
import useConversation from '../zustand/useConversation';
import useGetConversations from '../../hooks/useGetConversation';
import toast from 'react-hot-toast';

const Searchinput = () => {
  const [search, setSearch] = useState('');

  const { setSelectedConversation } = useConversation();
  const { conversations } = useGetConversations();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    if (search.trim().length < 3) {
      return toast.error('Please enter at least 3 characters to search');
    }

    const conversation = conversations.find((c) =>
      c.fullName.toLowerCase().includes(search.trim().toLowerCase())
    );

    if (conversation) {
      setSelectedConversation(conversation);
      setSearch('');
    } else {
      toast.error('No such user found!');
    }
  };

  return (
    <form onSubmit={handleSubmit} className='flex items-center gap-2'>
      <input
        type='text'
        placeholder='Search'
        className='w-full input h-9 text-sm rounded-full bg-slate-800/80 text-white placeholder:text-slate-400 border border-slate-700 focus:outline-none focus:border-sky-500'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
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

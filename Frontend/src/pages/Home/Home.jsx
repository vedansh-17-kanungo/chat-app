
import MessageContainer from '../../components/messages/MessageContainer';
import Sidebar from '../../components/Sidebar/Sidebar';
const Home = () => {
  return (
    <div className='flex sm:h-[450px] md:h-[550px] rounded-lg overflow-hidden bg-slate-900/50 backdrop-blur-xl border border-white/10'>
      <Sidebar />
      <MessageContainer />
    </div>
  );
};

export default Home;
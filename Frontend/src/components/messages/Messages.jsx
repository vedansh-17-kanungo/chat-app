import Message from './Message';

const Messages = () => {
  return (
    <div className='px-4 flex-1 overflow-auto'>
      <Message fromMe={false} text='Hi! Kaise ho?' />
      <Message fromMe={true} text='Main theek hoon, tum batao' />
      <Message fromMe={false} text='Sab badhiya!' />
      <Message fromMe={false} text='Sab badhiya!' />
      <Message fromMe={false} text='Sab badhiya!' />
      <Message fromMe={false} text='Sab badhiya!' />
      <Message fromMe={false} text='Sab badhiya!' />
      <Message fromMe={false} text='Sab badhiya!' />
      <Message fromMe={false} text='Sab badhiya!' />
      <Message fromMe={false} text='Sab badhiya!' />
    </div>
  );
};

export default Messages;
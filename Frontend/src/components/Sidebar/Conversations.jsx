import React from 'react'
import Conversation from './Conversation'
import useGetConversations from "../../hooks/useGetConversation";
import { getRandomEmoji } from "../../utils/emojis";
import { useMemo } from "react";

const Conversations = () => {
  const { loading, conversations } = useGetConversations();
  console.log("CONVERSATIONS",conversations);

  return (
   <div className='py-2 flex flex-col overflow-auto flex-1'>
    {conversations.map((conversation,idx) => (
  <Conversation
    key={conversation._id}
    conversation={conversation}
    emoji={getRandomEmoji()}
    lastidx={idx === conversations.length - 1}
  />
))}

{loading ? <span className='loading loading-spinner mx-auto'></span> : null}

    </div>
  )
}

export default Conversations ;


// starter code for this file
//  import React from 'react'
// import Conversation from './Conversation'

// const Conversations = () => {
//   return (
//<div className='py-2 flex flex-col overflow-auto flex-1'>
//     <Conversation></Conversation>
//     <Conversation></Conversation>
//     <Conversation></Conversation>
//     <Conversation></Conversation>
//     <Conversation></Conversation>
//     <Conversation></Conversation>
//     </div>
//   )
// }

// export default Conversations ;


import { useState } from "react";
import useConversation from "../zustand/useConversation";
import toast from "react-hot-toast";

const useSendMessage = () => {
  const [loading, setLoading] = useState(false);

  const {
    messages,
    setMessages,
    selectedConversation
  } = useConversation();

  const sendMessage = async (message) => {
    if (!selectedConversation?._id) {
      toast.error("Please select a conversation");
      return false;
    }

    setLoading(true);

    try {
      const res = await fetch(
        `/api/messages/send/${selectedConversation._id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ message })
        }
      );

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || "Message sending failed");
      }

      setMessages([...messages, data]);

      return true;

    } catch (error) {
      toast.error(error.message);
      console.error("SEND MESSAGE ERROR:", error);
      return false;

    } finally {
      setLoading(false);
    }
  };

  return { sendMessage, loading };
};

export default useSendMessage;

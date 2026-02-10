import { nanoid } from "nanoid";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";
type Message = {
  message: string;
  username: string;
};

const socket = io("http://localhost:3000");
const username = nanoid(4);

function App() {
  const [message, setMessage] = useState<string>("");
  const [groupChat, setgroupChat] = useState<Message[]>([]);

  useEffect(() => {
    socket.on("join noti", ({ message, username }: Message) => {
      const userName: string = username ? username : "Anonymous";
      setgroupChat((prev) => [...prev, { message, username: userName }]);
    });

    socket.on("leave noti", ({ message, username }: Message) => {
      const userName: string = username ? username : "Anonymous";
      setgroupChat((prev) => [...prev, { message, username : userName}]);
    });

    socket.on("send Message", ({ username, message }: Message) => {
      setgroupChat((prev) => [...prev, { message, username }]);
    });
  }, []);

  const submithandler = (e: React.SubmitEvent) => {
    e.preventDefault();
    socket.emit("send Message", {
      message,
      username,
    });
    setMessage("");
  };

  return (
    <div className="w-full h-screen flex justify-center items-center bg-gray-100">
      <div className="w-[90%] md:w-[30%] h-[90%] bg-white shadow-lg rounded-xl flex flex-col">
        <div className="p-4 border-b font-semibold text-lg bg-blue-500 text-white rounded-t-xl">
          Group Chat
        </div>

        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          {groupChat.map((chat, index) => {
            const isMe = chat.username === username;

            return (
              <div
                key={index}
                className={`flex ${isMe ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`px-4 py-2 rounded-lg max-w-[70%] 
          ${isMe ? "bg-blue-500 text-white" : "bg-gray-200"}`}
                >
                  {!isMe && chat.username !== "SYSTEM" && (
                    <div className="text-xs text-gray-600 mb-1">
                      {chat.username}
                    </div>
                  )}
                  {chat.message}
                </div>
              </div>
            );
          })}
        </div>

        <form
          onSubmit={submithandler}
          className="p-3 border-t flex gap-2 bg-gray-50 rounded-b-xl"
        >
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;

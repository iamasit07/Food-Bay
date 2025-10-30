import Sidebar from "@/components/Sidebar";
import ChatArea from "@/components/ChatArea";

const Landing = () => {
  return (
    <div className="flex bg-gray-200">
      <Sidebar />
      <ChatArea />
    </div>
  );
};

export default Landing;

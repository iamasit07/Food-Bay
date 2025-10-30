import BottomSidebar from "./BottomSidebar";
import MainSidebar from "./MainSidebar";
import TopSidebar from "./TopSidebar";

const Sidebar = () => {
  return (
    <div className="relative flex flex-col w-2xl md:max-w-sm h-screen">
      <TopSidebar />
      <MainSidebar />
      <BottomSidebar />
    </div>
  );
};

export default Sidebar;

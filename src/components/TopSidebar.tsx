import AssistantIcon from "@mui/icons-material/Assistant";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";

const TopSidebar = () => {
  return (
    <>
      <div>
        <div className="flex justify-between  items-center p-2">
          <div className="p-4 cursor-pointer">
            <MenuIcon />
          </div>
          <div className="p-4 cursor-pointer">
            <SearchIcon />
          </div>
        </div>
        <div className="mt-3">
          <div className="flex flex-col gap-4 p-4">
            <div className="flex items-center cursor-pointer">
              <div className="pl-2 pr-2 p-1">
                <AssistantIcon />
              </div>
              <div className="pl-2 pr-2 p-1">
                <span>New Chat</span>
              </div>
            </div>
            <div className="flex items-center cursor-pointer">
              <div className="pl-2 pr-2 p-1">
                <AutoAwesomeIcon />
              </div>
              <div className="pl-2 pr-2 p-1">
                <span>Generate Image</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TopSidebar;

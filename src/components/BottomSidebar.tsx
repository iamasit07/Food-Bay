import SettingsIcon from "@mui/icons-material/Settings";

const BottomSidebar = () => {
  return (
    <>
      <div className="fixed left-0 bottom-0 mb-5 ml-3">
        <div className="flex items-center p-4 cursor-pointer">
          <div className="pl-2 pr-2 p-1">
            <SettingsIcon />
          </div>
          <div className="pl-2 pr-2 p-1">
            <span>Setting & Help</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default BottomSidebar;

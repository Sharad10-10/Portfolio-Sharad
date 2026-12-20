import React from "react";

const MenuBar = ({ menubarTitle, rightSlot }) => {
  return (
    <div className="flex w-full items-center justify-between border-b border-black/5 bg-white/50 px-4 py-2.5 backdrop-blur-md dark:border-white/10 dark:bg-slate-800/60">
      <div className="flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-[#FF5F56] shadow-inner transition-transform hover:scale-110" />
        <span className="h-3 w-3 rounded-full bg-[#FFBD2E] shadow-inner transition-transform hover:scale-110" />
        <span className="h-3 w-3 rounded-full bg-[#27C93F] shadow-inner transition-transform hover:scale-110" />
      </div>

      <div className="flex-1 truncate px-3 text-center font-mono text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
        {menubarTitle}
      </div>

      <div className="flex min-w-[44px] items-center justify-end">
        {rightSlot || null}
      </div>
    </div>
  );
};

export default MenuBar;
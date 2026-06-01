import React from "react";

const ViewContainerBackButtonLayout = ({ children }) => {
  return (
    <div className="flex flex-row flex-wrap sm:flex-col gap-2 justify-between static sm:absolute left-5 w-full sm:w-40 [&_.btn]:border-white/80 [&_.btn]:bg-white/90 [&_.btn]:text-rose-600 [&_.btn]:shadow-lg [&_.btn]:backdrop-blur [&_.btn:hover]:bg-white">
      {children}
    </div>
  );
};

export default ViewContainerBackButtonLayout;

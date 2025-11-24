import React from "react";
import SideMenu from "../SideMenu/SideMenu";
import Body from "../Body/Body";

const Container = () => {
  return (
    <div className="flex m-auto h-[120vh] items-center justify-center w-[95vw] my-9 rounded-xl overflow-hidden">
    <SideMenu />
    <Body />
    </div>
  )
};

export default Container;


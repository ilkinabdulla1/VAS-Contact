import { useState,createContext } from "react";

export const SideBarContext = createContext();

export const SideBarProvider =(props)=>{
    const [sideBarOpen,setSideBarOpen] = useState(true);
      

  return  <SideBarContext.Provider value={[sideBarOpen,setSideBarOpen]}>
        {props.children}
    </SideBarContext.Provider>
}
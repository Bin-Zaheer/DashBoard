import { useState } from "react";
import { ColorChange } from "./ColorChange";
import SideBar from "../Components/SideBar";
import { SidebarHide } from "./SidebarHide";
import { ModelOpen } from "./ModelOpen";

export function ContextProvider({ children }) {
  
    const [change, setChange] = useState()
    const [hide, setHide] = useState()
    const [head, setHead] = useState('')
    const [model, setModel] = useState(false)

  return (
    (
      <ModelOpen.Provider value={{model, setModel}}>
      <SidebarHide.Provider value={{hide, setHide}}>
        <ColorChange.Provider value={{change, setChange}}>
        {children}
        </ColorChange.Provider>
        </SidebarHide.Provider>
        </ModelOpen.Provider>
    )
  );
}
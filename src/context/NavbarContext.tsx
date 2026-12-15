import { NavbarContext } from "./Context";
import { useState, type ReactNode } from "react";

export const NavbarContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [isOpenSidebar, setIsOpenSidebar] = useState(false);

  const value = {
    isCategoryDropdownOpen,
    setIsCategoryDropdownOpen,
    isOpenSidebar,
    setIsOpenSidebar,
  };

  return (
    <NavbarContext.Provider value={value}>{children}</NavbarContext.Provider>
  );
};

{
  /*
            {clickOnMenubar && (
            <Sidebar
              isOpenSidebar={clickOnMenubar}
              setIsOpenSidebar={setClickOnMenubar}
            />
          )}
  */
}

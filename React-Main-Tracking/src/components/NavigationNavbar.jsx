import Logo from "../assets/logo.svg";
import CloseLogoİcon from "../assets/icon-close.svg";
import Hamburgerİcon from "../assets/icon-hamburger.svg";

import NavigationNavbarDatas from "../DataBase/data";
import { useState } from "react";

const Navigation = () => {
  const [active, setActive] = useState(false);

  return (
    <>
      <div className="w-full  relative flex lg:px-50 sm:px-20 px-10  py-5 items-center justify-between  ">
        <img src={Logo} alt="" />
        <div className="w-auto  sm:flex sm:items-end sm:justify-end  h-auto ">
          <img
            src={active ? CloseLogoİcon : Hamburgerİcon}
            alt=""
            onClick={() => setActive(!active)}
            className="cursor-pointer sm:hidden"
          />
          <div
            className={`absolute bg-white p-5 sm:w-full  w-[90%] h-auto z-10 top-30 ${!active ? "opacity-0" : "opacity-100"} sm:relative sm:top-0 sm:opacity-100 sm:bg-transparent sm:flex sm:flex-row shadow-[-5px_5px_20px_rgb(165,165,165)] sm:shadow-none sm:gap-10 lg:gap-20  sm:items-center`}
            style={{
              transform: "translateX(50%)",
              right: "50%",
            }}
          >
            <ul className="flex flex-col sm:flex-row items-center justify-center gap-5 lg:gap-15 Family-Barlow-Condensed-700 text-xl text-[hsl(230,29%,20%)] mb-5 sm:mb-0 sm:gap-10">
              {NavigationNavbarDatas.map((element, index) =>
                element.id <= 3 ? (
                  <div key={index} className="no-underline hover:underline">
                    <a href="#">{element.context}</a>
                  </div>
                ) : (
                  ""
                ),
              )}
            </ul>
            <div className="w-2 h-2 bg-gray-500 rounded-full hidden sm:block "></div>
            <div className="w-full bg-gray-500 h-[0.1px] sm:hidden"></div>
            <div className="flex items-center justify-center sm:mt-0 sm:ml-auto mt-2">
              <div className="Family-Barlow-Condensed-700 text-xl text-gray-500">
                {NavigationNavbarDatas.map((element, index) =>
                  element.id == 4 ? (
                    <div key={index} className="no-underline hover:underline">
                      <a href="#">{element.context}</a>
                    </div>
                  ) : (
                    ""
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;

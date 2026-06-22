import { useEffect } from "react";
import { SecondSideDatas } from "../DataBase/data";

const SecondSide = () => {
  return (
    <>
      <div className="w-full  h-auto flex-col px-10 lg:px-0 mt-10">
        <div className="w-full h-auto flex items-center gap-5">
          <button
            className="px-3 py-1 rounded-2xl lg:text-2xl  lg:rounded-4xl bg-[#1A1E37] text-white Family-Barlow-Condensed-700 "
            style={{ letterSpacing: "2px" }}
          >
            {SecondSideDatas.map((elements, index) => {
              if (index === 0) {
                return elements.map(
                  (elements_0, elements_index_0) =>
                    elements_0.Type === "Title" && (
                      <p key={elements_index_0}>{elements_0.context}</p>
                    ),
                );
              }
              return null;
            })}
          </button>
          {SecondSideDatas.map((element, index) => {
            if (index == 0) {
              return element.map(
                (element_0, index_0) =>
                  element_0.Type === "Text" && (
                    <p
                      key={index_0}
                      className="  text-gray-500 Family-Barlow-Condensed-400 uppercase lg:text-3xl"
                      style={{ letterSpacing: "4px" }}
                    >
                      {element_0.context}
                    </p>
                  ),
              );
            }
            return null;
          })}
        </div>
        <div className="w-full h-auto flex items-start mt-5 flex-col gap-5 lg:mt-10">
          {SecondSideDatas.map((elements, index) => {
            if (index === 1) {
              return elements.map((elements_1, elements_index_1) => {
                return (
                  <div key={elements_index_1}>
                    <h1 className="text-[2.5rem] Family-Barlow-Condensed-700 uppercase lg:text-8xl leading-8.75 lg:leading-25 ">
                      {elements_1.Type === "Title" && elements_1.context}
                    </h1>
                    <p className="Family-Barlow-400 text-[1.2rem] lg:text-2xl lg:w-[80%] text-gray-500">
                      {elements_1.Type === "Text" && elements_1.context}
                    </p>
                  </div>
                );
              });
            }
            return null;
          })}
        </div>
        <div className="w-full h-auto flex gap-2  mt-4 lg:mt-20">
          <button className="w-1/2 lg:w-1/3 py-3 text-center bg-[hsl(0,100%,68%)] rounded-md hover:bg-[hsl(0,100%,68%,0.7)] transition-all duration-150 cursor-pointer">
            {SecondSideDatas.map((elements, index) => {
              if (index === 2) {
                return elements.map(
                  (elements_2, elements_index_2) =>
                    elements_2.Type === "ButtonText" && (
                      <p
                        key={elements_index_2}
                        className="Family-Barlow-Condensed-700 uppercase text-white text-sm "
                        style={{ letterSpacing: "1px" }}
                      >
                        {elements_2.context}
                      </p>
                    ),
                );
              }
              return null;
            })}
          </button>
          <button className="w-1/2 lg:w-1/3 py-3 text-center bg-transparent rounded-md">
            {SecondSideDatas.map((elements, index) => {
              if (index === 2) {
                return elements.map(
                  (elements_2, elements_index_2) =>
                    elements_2.Type === "Text" && (
                      <p
                        key={elements_index_2}
                        className="Family-Barlow-Condensed-700 uppercase text-gray-400 text-sm"
                        style={{ letterSpacing: "1px" }}
                      >
                        {elements_2.context}
                      </p>
                    ),
                );
              }
              return null;
            })}
          </button>
        </div>
      </div>
    </>
  );
};

export default SecondSide;

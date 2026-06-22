import Devices from "../assets/illustration-devices.svg";

// relative w-full lg:w-1/2 h-full overflow-visible

const FirstSide = () => {
  return (
    <>
      <div className="w-120 lg:w-full lg:left-50 lg:right-0 left-13 sm:left-0 relative right-10  h-auto flex items-center justify-center overflow-x-hidden  lg:relative ">
        <img src={Devices} alt="" className="" />
      </div>
    </>
  );
};

export default FirstSide;

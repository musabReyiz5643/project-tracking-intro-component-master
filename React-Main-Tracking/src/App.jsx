import "./App.css";

import Navigation from "./components/NavigationNavbar";
import FirstSide from "./components/FirstSide";
import Footer from "./components/Footer";
import SecondSide from "./components/SecondSide";

function App() {
  return (
    <>
      <div
        className="w-full flex flex-col min-h-screen  relative"
        id="Container-Main"
      >
        <div className="w-1/2 h-1/2 bg-gray-300 absolute right-0 rounded-bl-[2.5rem] -z-10"></div>
        <Navigation />
        <div className="w-full flex-1 h-auto flex gap-5 lg:gap-0 flex-col lg:flex-row-reverse items-center justify-center overflow-hidden lg:px-50">
          <FirstSide />
          <SecondSide />
        </div>
		<Footer />
      </div>
    </>
  );
}

export default App;

import { useDarkMode } from "./hook/useDarkMode";
import logo from "./assets/images/logo.svg";
import sun from "./assets/images/icon-sun.svg";
import moon from "./assets/images/icon-moon.svg";
import { CardList } from "./components/CardList";

function App() {
  const { isDark, toggle } = useDarkMode();

  return (
    <main className="flex flex-col bg-[linear-gradient(180deg,#ebf2fc_0%,#eef8f9_100%)] dark:bg-[linear-gradient(180deg,#040918_0%,#091540_100%)] w-full h-screen p-2 dark:text-white text-slate-900">
      <div className="flex justify-between p-2 rounded-md m-2 shadow-[0_0px_4px_rgba(0,0,0,0.10)] bg-gray-50 dark:bg-slate-800">
        <img src={logo} alt="logo" className="dark:invert" />
        <button
          onClick={toggle}
          className="p-2 rounded-lg border border-transparent hover:border hover:border-red-500 bg-gray-200 dark:bg-slate-700 transition cursor-pointer"
        >
          {isDark ? <img src={sun} alt="sun" /> : <img src={moon} alt="moon" />}
        </button>
      </div>

      <CardList />
    </main>
  );
}

export default App;

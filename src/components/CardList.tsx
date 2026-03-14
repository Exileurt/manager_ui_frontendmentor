import { useCallback, useState } from "react";
import cardsData from "../data/data.json";
import Toggle from "./Toggle";

interface Card {
  logo: string;
  name: string;
  description: string;
  isActive: boolean;
}

export function CardList() {
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");
  const [cards, setCards] = useState<Card[]>(cardsData);

  const toggleCard = useCallback((name: string) => {
    setCards((prev) =>
      prev.map((card) =>
        card.name === name ? { ...card, isActive: !card.isActive } : card,
      ),
    );
  }, []);

  const deleteCard = useCallback((name: string) => {
    setCards((prev) => prev.filter((card) => card.name !== name));
  }, []);

  const btnClass = (value: "all" | "active" | "inactive") =>
    filter === value
      ? "bg-red-500 shadow-[0_0px_4px_rgba(0,0,0,0.10)] text-white py-1 px-4 rounded-full ring-1 ring-red-500 ring-offset-1 cursor-pointer dark:ring-0 dark:ring-offset-0"
      : "bg-gray-50 shadow-[0_0px_4px_rgba(0,0,0,0.10)] text-black py-1 px-4 rounded-full hover:ring-1 hover:ring-red-500 ring-offset-1 transition cursor-pointer dark:ring-0 dark:ring-offset-0";

  const filteredCards = (): Card[] => {
    if (filter === "active") {
      return cards.filter((card) => card.isActive === true);
    } else if (filter === "inactive") {
      return cards.filter((card) => card.isActive === false);
    } else return cards;
  };

  return (
    <div className="">
      <div className="flex justify-between mx-10 my-6">
        <div className="font-bold text-2xl">Extension List</div>
        <div className="flex gap-2">
          <button onClick={() => setFilter("all")} className={btnClass("all")}>
            All
          </button>
          <button
            onClick={() => setFilter("active")}
            className={btnClass("active")}
          >
            Active
          </button>
          <button
            onClick={() => setFilter("inactive")}
            className={btnClass("inactive")}
          >
            Inactive
          </button>
        </div>
      </div>

      <div className="w-full flex flex-wrap gap-2 justify-center ">
        {filteredCards().map((item, index) => (
          <div
            key={index}
            className="bg-gray-50 shadow-[0_0px_4px_rgba(0,0,0,0.10)] w-82 rounded-md p-3 bg-grey-50 dark:bg-slate-800 dark:border dark:border-slate-600"
          >
            <div className="flex items-start">
              <img src={item.logo} />
              <div className="pl-3">
                <h2 className="font-bold">{item.name}</h2>
                <p className="font-light text-sm">{item.description}</p>
              </div>
            </div>

            <div className="flex justify-between items-center mt-8">
              <button
                onClick={() => deleteCard(item.name)}
                className="border rounded-full px-3 py-1 text-sm hover:bg-red-500 dark:border-slate-500 hover:border-transparent transition"
              >
                Remove
              </button>
              <Toggle
                isActive={item.isActive}
                onToggle={() => toggleCard(item.name)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import SortButton from "./SortButton";
import { SortVariants } from "../utils/apiTypeDeclaration";

type TitleProps = {
  sortingFn: (operation: SortVariants) => void;
};

export default function TitleBar({ sortingFn }: TitleProps) {
  const [showButton, setShowButton] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div className="relative w-full flex justify-center z-50 sticky top-0">
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`absolute right-4 top-1/2 -translate-y-1/2 bg-indigo-500 text-white p-2 rounded-full shadow-md hover:bg-indigo-600 transition-all  ${
          showButton
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ArrowUp size={20} />
      </button>
      <div className="flex flex-row justify-center justify-items-center items-center w-4/5 p-3 shadow-lg rounded-xl  bg-white">
        <span className="w-1/5">Logo</span>
        <span className="w-1/5">Nazwa</span>
        <div className="w-1/5 md:relative flex-col xl:flex items-center justify-center">
          <span>Aktualna Cena</span>
          <div className="xl:absolute xl:right-3 flex items-center justify-center">
            <SortButton onClick={sortingFn} sortType="PriceAsc" />
            <SortButton onClick={sortingFn} sortType="PriceDsc" />
          </div>
        </div>
        <div className="w-1/5 md:relative flex-col xl:flex items-center justify-center">
          <span className="w-1/5">Zmiana 24h</span>
          <div className="xl:absolute xl:right-3 flex items-center justify-center">
            <SortButton onClick={sortingFn} sortType="24changeAsc" />
            <SortButton onClick={sortingFn} sortType="24changeDsc" />
          </div>
        </div>
        <div className="w-1/5 md:relative flex-col xl:flex items-center justify-center">
          <span className="w-1/5">Kapitalizacja Rynkowa</span>
          <div className="xl:absolute xl:right-3 flex items-center justify-center">
            <SortButton onClick={sortingFn} sortType="marketCapAsc" />
            <SortButton onClick={sortingFn} sortType="marketCapDsc" />
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router";

import { formatDate, formatMarketCap } from "../utils/utils";
import { CryptoData } from "../utils/apiTypeDeclaration";
import { useInView } from "../hooks/useInView";

type CoinProps = {
  coinData: CryptoData;
};

export default function DataRow({ coinData }: CoinProps) {
  const { ref, isVisible } = useInView();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isLoading, setIsLoadnig] = useState<boolean>(false);

  const navigate = useNavigate();

  return (
    <div
      ref={ref}
      className={`transition-all duration-400 ease-in-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      } flex-col justify-items-center justify-center w-4/5 p-3   bg-white/20   border-white/20 rounded-xl shadow-lg m-1 hover:bg-gray-100 hover:-translate-y-0.75 hover:scale-103 will-change-transform backface-hidden `}
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex flex-row items-center justify-items-center justify-between w-full">
        <span className="w-1/5 ">
          <img
            src={coinData.image}
            alt="coin image"
            className="h-10 w-10 justify-self-center"
          />
        </span>
        <span className="w-1/5">
          <p className="font-bold scale-103">{coinData.name}</p>
        </span>
        <span className="w-1/5">
          <p className="font-number "> {coinData.current_price}</p>
        </span>
        <span className="w-1/5">
          <p
            className={`font-number
            ${
              coinData.price_change_percentage_24h > 0
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {coinData.price_change_percentage_24h}
          </p>
        </span>
        <span className="w-1/5 ">
          <p className="font-number">
            {formatMarketCap(coinData.market_cap)} $
          </p>
        </span>
      </div>
      <div
        className={`font-number flex flex-col overflow-hidden transition-all duration-300  ${
          isOpen ? "max-h-40" : "max-h-0 hidden"
        }`}
      >
        <div className="flex flex-row justify-center gap-8">
          <span className="flex flex-row text-2xl items-center p-3">
            Max 24h:<p className="text-xl ml-2"> {coinData.high_24h} </p>
          </span>
          <span className="flex flex-row text-2xl items-center">
            Min 24h:<p className="text-xl ml-2"> {coinData.low_24h} </p>
          </span>
        </div>
        <div className="flex flex-row justify-center gap-8">
          <span className="flex flex-row text-2xl items-center p-3">
            All time max:
            <p className="text-xl ml-2 items-center">
              {coinData.ath} on {formatDate(coinData.ath_date)}
            </p>
          </span>
          <span className="flex flex-row text-2xl items-center">
            All time low:
            <p className="text-xl ml-2 items-center">
              {coinData.atl} on {formatDate(coinData.atl_date)}
            </p>
          </span>
        </div>
        <div>
          <button
            className={`hover:bg-gray-300 p-2 m-2 rounded-lg shadow-lg active:shadow-none active:translate-y-1 transition-transform`}
            onClick={(event) => {
              event.stopPropagation();
              setIsLoadnig(true);
              navigate(`${coinData.id}`);
            }}
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              "View details"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

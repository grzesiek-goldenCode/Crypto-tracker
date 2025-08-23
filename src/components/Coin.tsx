import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { CoinData } from "../utils/apiTypeDeclaration";
import { formatDate, getChartData } from "../utils/utils";
import Chart from "./Chart";

type CoinDetailProps = {
  coinData: CoinData;
};

export default function Coin({ coinData }: CoinDetailProps) {
  const [descriptionOpen, setDescriptionOpen] = useState(false);
  const [range, setRange] = useState<1 | 7 | 30 | 365>(1);
  const ranges: { label: string; value: 1 | 7 | 30 | 365 }[] = [
    { label: "24h", value: 1 },
    { label: "7d", value: 7 },
    { label: "30d", value: 30 },
    { label: "365d", value: 365 },
  ];
  const id = coinData.id;

  const { data } = useQuery({
    queryKey: ["chart", range],
    queryFn: () => getChartData({ id, range: range }),
  });

  return (
    <div>
      {!coinData && <p>Brak informacji o tej walucie</p>}
      {coinData && (
        <section id="coin-details">
          <div className="flex  justify-center items-center">
            <div className=" bg-white/20 backdrop-blur-md  border-white/20 rounded-xl shadow-lg p-3 xl:p-6 xl:w-7/10 mx-5 my-3">
              <div className="flex  flex-col md:flex-row justify-evenly xl:gap-30 items-center ">
                <p className="w-20 h-20">
                  <img src={coinData.image.large} alt="coin logo" />
                </p>
                <span>
                  <p className="text-3xl">{coinData.name}</p>
                  <button
                    onClick={() => setDescriptionOpen(!descriptionOpen)}
                    className="text-sm bg-gray-200 backdrop-blur-lg rounded-md p-1 m-1 hover:bg-gray-300 w-30 scale-70"
                  >
                    {descriptionOpen ? (
                      <p>Ukryj opis</p>
                    ) : (
                      <p>Pokaż opis (en)</p>
                    )}
                  </button>
                </span>
                <p className="text-2xl p-2">{coinData.symbol}</p>
                <p>Data utworzenia: {coinData.genesis_date}</p>
                {coinData.country_origin.length > 0 && (
                  <p className="p-2">
                    Kraj utworzenia: {coinData.country_origin}
                  </p>
                )}
              </div>
              <div className="flex  items-center w-full justify-center align-center">
                <p
                  className={`w-7/10 text-sm ${
                    !descriptionOpen ? "hidden" : ""
                  }`}
                >
                  {coinData.description.en.length > 0
                    ? coinData.description.en
                    : "Brak opisu!"}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col xl:flex-row items-center justify-center xl:gap-15">
            <div className="flex flex-col bg-white/20  border-white/20 rounded-xl shadow-lg p-4 xl:p-6 xl:w-2/10 items-start align-middle m-3 xl:m-5 ">
              <span className=" flex flex-row text-xl">
                Pozycja:{" "}
                <p className="text-2xl ml-2">{coinData.market_cap_rank}</p>
              </span>
              <span className="flex flex-row text-xl">
                Cena rynkowa:{" "}
                <p className="text-2xl ml-2">
                  {coinData.market_data.current_price.usd}${" "}
                </p>
              </span>
            </div>
            <div className=" flex flex-col  bg-white/20  border-white/20 rounded-xl shadow-lg p-6 xl:w-2/10 items-start align-middle m-2 xl:m-5">
              <span className=" flex flex-row text-xl p-2">
                Zmiana % w ciągu ostanich 24h:{" "}
                <p
                  className={`text-2xl ml-2 ${
                    coinData.market_data.price_change_percentage_24h > 0
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {coinData.market_data.price_change_percentage_24h}
                </p>
              </span>
              <span className=" flex flex-row text-xl p-2">
                Zmiana % w ciągu ostanich 14 dni:{" "}
                <p
                  className={`text-2xl ml-2 ${
                    coinData.market_data.price_change_percentage_14d > 0
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {coinData.market_data.price_change_percentage_14d}
                </p>
              </span>
              <span className=" flex flex-row text-xl p-2">
                Zmiana % w ciągu ostaniego roku:{" "}
                <p
                  className={`text-2xl ml-2 ${
                    coinData.market_data.price_change_percentage_1y > 0
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {coinData.market_data.price_change_percentage_1y}
                </p>
              </span>
            </div>
            <div className="flex flex-col  bg-white/20 backdrop-blur-md  border-white/20 rounded-xl shadow-lg p-6 xl:w-2/10 items-start align-middle m-2 xl:m-5">
              <span className=" flex flex-row text-xl p-2 items-center">
                Najwyższa cena w historii:
                <span className="text-2xl ml-2 ">
                  {coinData.market_data.ath.usd}$
                  <p className="text-lg">
                    {formatDate(coinData.market_data.ath_date.usd)}
                  </p>
                </span>
              </span>
              <span className=" flex flex-row text-xl p-2 items-center font-orbitron">
                Najniższa cena w historii:
                <span className="text-2xl ml-2 ">
                  {coinData.market_data.atl.usd}$
                  <p className="text-lg font-rajdhani">
                    {formatDate(coinData.market_data.atl_date.usd)}
                  </p>
                </span>
              </span>
            </div>
          </div>
          <div
            id="charts"
            className="w-full  flex flex-col items-center justify-center"
          >
            <div className="flex gap-2 my-4">
              {ranges.map((r) => (
                <button
                  key={r.value}
                  className={`px-3 py-1 rounded-full text-sm ${
                    range === r.value ? "bg-gray-400 text-white" : "bg-gray-100"
                  }`}
                  onClick={() => setRange(r.value)}
                >
                  {r.label}
                </button>
              ))}
            </div>
            {data && <Chart data={data} />}
          </div>
        </section>
      )}
    </div>
  );
}

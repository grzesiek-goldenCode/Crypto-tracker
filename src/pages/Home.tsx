import { useQuery } from "@tanstack/react-query";

import PageContent from "../components/PageContent";
import { getMarketData } from "../utils/utils";

import DataRow from "../components/DataRow";
import TitleBar from "../components/TitleBar";
import { sortData } from "../utils/utils";
import { useState } from "react";
import { CryptoData, SortVariants } from "../utils/apiTypeDeclaration";

function HomePage() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["crypto"],
    queryFn: getMarketData,
  });

  const [sortedData, setSortedData] = useState<CryptoData[] | null>(null);

  function handleSort(operation: SortVariants) {
    if (!data) {
      return;
    }
    const sorted = sortData({ data: data, operation: operation });
    setSortedData(sorted);
  }

  let listData: CryptoData[] | null = [];
  if (sortedData !== null) {
    listData = sortedData;
  } else if (data) {
    listData = data;
  }

  return (
    <PageContent>
      <p className="font-Orbitron">
        Top kryptowaluty sortowane po kapitalizacji rynkowej
      </p>
      <div className="flex flex-col items-center mt-5">
        {listData && <TitleBar sortingFn={handleSort} />}
        {isLoading && (
          <p className="mt-30 animate-spin inline-block w-10 h-10 border-4 border-gray-300 border-t-transparent rounded-full"></p>
        )}
        {isError && <p className="mt-10">Błąd pobierania danych z serwera.</p>}
        {isError && <p>{error.message}</p>}
        {listData &&
          listData.map((coin) => <DataRow coinData={coin} key={coin.id} />)}
      </div>
    </PageContent>
  );
}

export default HomePage;

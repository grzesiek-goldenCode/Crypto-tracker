import { useState, useEffect } from "react";

import {
  CryptoData,
  CoinData,
  SortVariants,
  ChartPriceData,
} from "./apiTypeDeclaration";

type ApiProps = {
  id: string;
};

type SortProps = {
  data: CryptoData[];
  operation: SortVariants;
};

export type ChartDataProps = {
  id: string;
  range: number;
};

type RawEntry = number[];

const BASE_URL: string = "https://api.coingecko.com/api/v3/";
const api_key = import.meta.env.VITE_API_KEY;

const options = {
  Accept: "application/json",
  "x-cg-demo-api-key": api_key,
};

// Pobieranie listy monet z podstawowymi danymi - wyświetla pierwsze 100, można dodać też strony żeby wyświetliło następne
export async function getMarketData(): Promise<CryptoData[]> {
  const response = await fetch(`${BASE_URL}coins/markets?vs_currency=usd`, {
    headers: options,
  });

  if (!response.ok) {
    throw new Error("Could not fetch data");
  }

  const data = (await response.json()) as CryptoData[];
  return data;
}

// Wyświetlanie szczegółów konkretnej waluty
export async function getCoinData({ id }: ApiProps): Promise<CoinData> {
  const response = await fetch(`${BASE_URL}coins/${id}`, {
    headers: options,
  });

  if (!response.ok) {
    throw new Error("Could not fetch data!");
  }

  const data = (await response.json()) as CoinData;
  return data;
}

// Pobieranie danych do wykresu dla konkretnej monety
export async function getChartData({
  id,
  range,
}: ChartDataProps): Promise<ChartPriceData> {
  const response = await fetch(
    `${BASE_URL}coins/${id}/market_chart?vs_currency=usd&days=${range}`,
    {
      headers: options,
    }
  );

  if (!response.ok) {
    throw new Error("Could not fetch graph data!");
  }

  const data = await response.json();

  const chartPriceData = data.prices;

  const chartData = chartPriceData.map(([timestamp, price]: RawEntry) => ({
    time: formatXAxisLabel(timestamp, range),
    price: price,
  }));

  return chartData as ChartPriceData;
}

// Formatowanie daty do wyświetlania w szczegółach
export function formatDate(dateString: string): string {
  const date = new Date(dateString);

  return date.toLocaleString("pl-PL", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
  });
}

// Sortowanie danych pobieranych z api - automatycznie są sortowane po market_cap
export function sortData({ data, operation }: SortProps): CryptoData[] {
  let sortedData;
  switch (operation) {
    case "PriceAsc":
      sortedData = [...data].sort((a, b) => a.current_price - b.current_price);
      return sortedData;
    case "PriceDsc":
      sortedData = [...data].sort((a, b) => b.current_price - a.current_price);
      return sortedData;
    case "24changeAsc":
      sortedData = [...data].sort(
        (a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h
      );
      return sortedData;
    case "24changeDsc":
      sortedData = [...data].sort(
        (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h
      );
      return sortedData;
    case "marketCapAsc":
      sortedData = [...data].sort((a, b) => a.market_cap - b.market_cap);
      return sortedData;
    case "marketCapDsc":
      sortedData = [...data].sort((a, b) => b.market_cap - a.market_cap);
      return sortedData;
    default:
      return data;
  }
}

// Format liczby kapitalizacji rynkowej do krótkiej, czytelnej postaci
export function formatMarketCap(value: number): string {
  if (value >= 1e12) return (value / 1e12).toFixed(2) + " T";
  if (value >= 1e9) return (value / 1e9).toFixed(2) + " B";
  if (value >= 1e6) return (value / 1e6).toFixed(2) + " M";
  if (value >= 1e3) return (value / 1e3).toFixed(2) + " K";
  return value.toString();
}

// Format daty dla wykresu - można usunąć rok / miesiąc / dzien żeby otrzymać same godziny dla wykresu 24h
export function formatChartDate(input: number): string {
  const date = new Date(input);
  return date.toLocaleString("pl-PL", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Funkcja formatuje wyświetlane opisy dla osi X - zależnie od wybranego zakresu - value -> timestamp, range - zakres dni na wykresie - dla czytelności
const formatXAxisLabel = (value: number, range: number) => {
  const date = new Date(value);

  if (range === 1) {
    // Dla 24h: pokazuj godziny
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } else if (range > 1 && range <= 30) {
    return date.toLocaleDateString([], { month: "numeric", day: "numeric" });
  } else {
    // Dla 7 i 30 dni: tylko data
    return date.toLocaleDateString();
  }
};

// Fuckja sprawdzająca rozmiar okna - dostosowanie ilości tick na wykresie
export function useWindowWidth() {
  const [width, setWidth] = useState<number>(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return width;
}

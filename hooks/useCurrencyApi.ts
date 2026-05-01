import { useQuery, keepPreviousData } from "@tanstack/react-query";
interface CountriesResponse {
  status: string;
  data: {
    counties: string[];
  };
}

interface ConversionResponse {
  status: string;
  data: {
    rate: number;
    amount: number;
    result: number;
  };
}

const baseUrl =
  process.env.NEXT_PUBLIC_INTERNAL_API_URL ||
  process.env.INTERNAL_API_URL ||
  "https://currency-conversation-be.onrender.com";

export const useCurrencies = () => {
  return useQuery({
    queryKey: ["currencies"],
    queryFn: async (): Promise<string[]> => {
      const response = await fetch(baseUrl + "/api/convert/countries");
      if (!response.ok) throw new Error("Failed to fetch currencies");
      const data: CountriesResponse = await response.json();
      return data.data.counties;
    },
    staleTime: 1000 * 60 * 60, // 1 hour
  });
};

export const useExchangeRate = (from: string, to: string, amount: number) => {
  return useQuery({
    queryKey: ["exchangeRate", from, to, amount],
    queryFn: async (): Promise<ConversionResponse> => {
      let url = `${baseUrl}/api/convert?from=${from}&to=${to}`;
      if (amount > 0) {
        url += `&amount=${amount}`;
      }
      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to fetch exchange rate");
      return response.json();
    },
    enabled: !!from && !!to,
    placeholderData: keepPreviousData,
  });
};

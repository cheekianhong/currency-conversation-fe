// components/currency-converter/CurrencyConverter.tsx
"use client";

import React, { useState } from "react";
import { useCurrencies, useExchangeRate } from "@/hooks/useCurrencyApi";

// ─── Flag SVG Components ───────────────────────────────────────────────────────

const USFlag = () => (
  <svg width="45" height="45" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="22.5" cy="22.5" r="22.5" fill="#F0F0F0" />
    {[0, 2, 4, 6, 8, 10, 12].map((i) => (
      <rect
        key={i}
        x="0"
        y={6.5 + i * 2.3}
        width="45"
        height="2.3"
        fill="#D80027"
        clipPath="url(#circle-clip)"
      />
    ))}
    <rect x="0" y="0" width="22" height="24" fill="#003399" clipPath="url(#circle-clip)" />
    {[0, 1, 2, 3, 4].map((row) =>
      [0, 1, 2, 3].map((col) => (
        <circle
          key={`${row}-${col}`}
          cx={2.5 + col * 4.8 + (row % 2 === 1 ? 2.4 : 0)}
          cy={3 + row * 4}
          r="0.8"
          fill="white"
          clipPath="url(#blue-clip)"
        />
      )),
    )}
    <defs>
      <clipPath id="circle-clip">
        <circle cx="22.5" cy="22.5" r="22.5" />
      </clipPath>
      <clipPath id="blue-clip">
        <rect x="0" y="0" width="22" height="24" />
      </clipPath>
    </defs>
  </svg>
);

const SGFlag = () => (
  <svg width="45" height="45" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="22.5" cy="22.5" r="22.5" fill="#EE2536" />
    <rect x="0" y="22.5" width="45" height="22.5" fill="white" clipPath="url(#sg-circle)" />
    <circle cx="16" cy="15" r="7" fill="white" />
    <circle cx="19" cy="13" r="6" fill="#EE2536" />
    {[0, 1, 2, 3, 4].map((i) => {
      const angle = ((i * 72 - 90) * Math.PI) / 180;
      return (
        <circle
          key={i}
          cx={27 + Math.cos(angle) * 4.5}
          cy={15 + Math.sin(angle) * 4.5}
          r="1.2"
          fill="white"
        />
      );
    })}
    <defs>
      <clipPath id="sg-circle">
        <circle cx="22.5" cy="22.5" r="22.5" />
      </clipPath>
    </defs>
  </svg>
);

// ─── Swap Icon ─────────────────────────────────────────────────────────────────

const SwapIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M13.23 15.75C13.23 16.021 13.318 16.285 13.482 16.502C13.645 16.719 13.874 16.877 14.135 16.952C14.396 17.026 14.674 17.014 14.928 16.917C15.181 16.82 15.396 16.643 15.54 16.412L18.9 13.054C19.016 12.938 19.108 12.8 19.171 12.648C19.234 12.496 19.266 12.334 19.266 12.17C19.266 12.005 19.233 11.843 19.171 11.691C19.108 11.539 19.015 11.402 18.899 11.286C18.783 11.17 18.645 11.078 18.494 11.015C18.342 10.952 18.179 10.92 18.015 10.92C17.851 10.92 17.688 10.952 17.537 11.015C17.385 11.078 17.247 11.17 17.131 11.286L15.731 12.686V3.25C15.731 2.918 15.6 2.601 15.365 2.366C15.131 2.132 14.813 2 14.481 2C14.15 2 13.832 2.132 13.597 2.366C13.363 2.601 13.231 2.918 13.231 3.25V15.687V15.75H13.23Z"
      fill="white"
    />
    <path
      d="M10.77 8.25C10.77 7.979 10.682 7.715 10.518 7.498C10.355 7.281 10.126 7.123 9.865 7.048C9.604 6.974 9.326 6.986 9.072 7.083C8.819 7.18 8.604 7.357 8.46 7.588L5.101 10.946C4.982 11.062 4.887 11.199 4.821 11.352C4.756 11.505 4.721 11.669 4.72 11.834C4.718 12 4.75 12.165 4.813 12.319C4.876 12.472 4.968 12.612 5.086 12.729C5.203 12.847 5.343 12.939 5.496 13.002C5.65 13.065 5.815 13.097 5.98 13.095C6.146 13.094 6.31 13.059 6.463 12.994C6.616 12.928 6.753 12.833 6.869 12.714L8.27 11.314V20.75C8.27 21.082 8.402 21.399 8.636 21.634C8.871 21.868 9.188 22 9.52 22C9.852 22 10.169 21.868 10.404 21.634C10.638 21.399 10.77 21.082 10.77 20.75V8.313V8.25Z"
      fill="white"
    />
  </svg>
);

// ─── Chevron Icon ──────────────────────────────────────────────────────────────

const ChevronDown = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12.293 5.293L8 9.586L3.707 5.293L2.293 6.707L8 12.414L13.707 6.707L12.293 5.293Z"
      fill="#3C3C3C"
      fillOpacity="0.5"
    />
  </svg>
);

// ─── Currency Selector ─────────────────────────────────────────────────────────

interface CurrencyRowProps {
  currency: string;
  amount: string;
  label: "Amount" | "Converted Amount";
  isEditable?: boolean;
  onClick: () => void;
  onChangeAmount?: (val: string) => void;
}

const CurrencyRow: React.FC<CurrencyRowProps> = ({
  currency,
  amount,
  label,
  isEditable = false,
  onClick,
  onChangeAmount,
}) => {
  return (
    <div className="px-5">
      <p className="mb-3 font-sans text-[14px] font-normal text-[#808080]">{label}</p>
      <div className="flex items-center justify-between">
        {/* Flag + currency selector */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          className="flex cursor-pointer items-center gap-2 border-none bg-transparent p-0"
        >
          <div className="flex h-[45px] w-[45px] items-center justify-center overflow-hidden rounded-full bg-[#eee]">
            {currency === "USD" ? (
              <USFlag />
            ) : currency === "SGD" ? (
              <SGFlag />
            ) : (
              <span>{currency?.[0]}</span>
            )}
          </div>
          <span className="ml-1 font-sans text-[20px] font-semibold text-[#1F2261]">
            {currency}
          </span>
          <div className="ml-1">
            <ChevronDown />
          </div>
        </button>

        {/* Amount display */}
        {isEditable ? (
          <input
            type="number"
            value={amount}
            onChange={(e) => onChangeAmount?.(e.target.value)}
            className="flex h-[50px] w-[180px] items-center justify-end rounded-[10px] border-[1.5px] border-[#26278D] bg-white pr-4 text-right font-sans text-[20px] font-medium tracking-tight text-[#3C3C3C] outline-none"
            placeholder="0.00"
          />
        ) : (
          <div className="flex h-[50px] w-[180px] items-center justify-end rounded-[10px] border-[1.5px] border-transparent bg-[#F3F4F6] pr-4 transition-colors">
            <span className="font-sans text-[20px] font-medium tracking-tight text-[#3C3C3C]">
              {amount}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Main Component ────────────────────────────────────────────────────────────

const CurrencyModal = ({
  isOpen,
  onClose,
  currencies,
  onSelect,
}: {
  isOpen: boolean;
  onClose: () => void;
  currencies: string[] | undefined;
  onSelect: (currency: string) => void;
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  if (!isOpen) return null;

  const filteredCurrencies = currencies?.filter((currency) =>
    currency.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="absolute inset-0 z-50 flex flex-col bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-[20px] font-bold text-[#111827]">Select Currency</h2>
        <button
          onClick={() => {
            setSearchTerm("");
            onClose();
          }}
          className="text-[16px] font-medium text-[#26278D]"
        >
          Close
        </button>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Search currency..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-[10px] border border-gray-300 bg-[#F3F4F6] p-3 text-[16px] text-[#3C3C3C] outline-none focus:border-[#26278D] focus:bg-white"
        />
      </div>

      <div className="flex-1 overflow-y-auto">
        <ul className="m-0 list-none p-0">
          {filteredCurrencies?.length === 0 ? (
            <li className="p-4 text-center text-[#808080]">No currencies found.</li>
          ) : (
            filteredCurrencies?.map((currency) => (
              <li key={currency}>
                <button
                  onClick={() => {
                    onSelect(currency);
                    setSearchTerm("");
                    onClose();
                  }}
                  className="w-full cursor-pointer border-b border-[#eee] bg-transparent p-4 text-left text-[18px] font-medium text-[#3C3C3C]"
                >
                  {currency}
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

const CurrencyConverter: React.FC = () => {
  const { data: currencies } = useCurrencies();
  const [fromCurrency, setFromCurrency] = useState<string>("USD");
  const [toCurrency, setToCurrency] = useState<string>("SGD");
  const [rawAmount, setRawAmount] = useState("1000");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectingField, setSelectingField] = useState<"from" | "to" | null>(null);

  const {
    data: conversion,
    isPending,
    isError,
  } = useExchangeRate(fromCurrency, toCurrency, parseFloat(rawAmount) || 0);

  const rate = conversion?.data.rate ?? 0; // Fallback to mockup value if no API

  // Use API result if available, else fallback to calculate with rate
  const convertedAmount =
    conversion?.data.result !== undefined
      ? conversion.data.result.toFixed(2)
      : ((parseFloat(rawAmount) || 0) * rate).toFixed(2);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    // Swap the amounts too! Since we only keep track of rawAmount in state,
    // we set it to the currently converted amount.
    setRawAmount(convertedAmount);
  };

  return (
    <div className="flex w-full justify-center bg-transparent">
      <div className="relative mx-auto flex min-h-[812px] w-full max-w-[400px] flex-col overflow-hidden bg-[#F7F7FA] font-sans sm:min-h-[750px] sm:rounded-[40px] sm:border sm:border-slate-100 sm:shadow-xl">
        {/* Background radial gradient circle */}
        <div
          className="pointer-events-none absolute -top-[100px] -left-[100px] z-0 h-[800px] w-[800px] rounded-full"
          style={{
            background: "radial-gradient(circle, #E3E5FE 0%, rgba(221, 246, 243, 0) 70%)",
          }}
        />

        <CurrencyModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          currencies={currencies || []}
          onSelect={(currency) => {
            if (selectingField === "from") setFromCurrency(currency);
            else setToCurrency(currency);
          }}
        />

        <div className="relative z-10 flex flex-1 flex-col">
          {/* Header */}
          <div className="px-10 pt-[70px] pb-[40px] text-center">
            <h1 className="mb-3 text-[26px] font-bold tracking-[-0.02em] text-[#111827]">
              Currency Converter
            </h1>
            <p className="m-0 text-[15px] leading-[1.4] tracking-tight text-[#6B7280]">
              Check live rates, set rate alerts, receive notifications and more.
            </p>
          </div>

          {/* Card */}
          <div className="relative z-20 mx-5 rounded-[24px] bg-white pt-6 pb-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            {/* From currency row */}
            <CurrencyRow
              currency={fromCurrency}
              amount={rawAmount}
              label="Amount"
              isEditable={true}
              onChangeAmount={setRawAmount}
              onClick={() => {
                setSelectingField("from");
                setIsModalOpen(true);
              }}
            />

            {/* Divider + Swap button */}
            <div className="relative mx-5 my-6">
              <div className="h-[1px] w-full bg-[#F3F4F6]" />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleSwap();
                }}
                className="absolute top-1/2 left-1/2 flex h-[48px] w-[48px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-none bg-[#1e1b4b] shadow-lg transition-transform active:scale-95"
              >
                <SwapIcon />
              </button>
            </div>

            {/* To currency row */}
            <CurrencyRow
              currency={toCurrency}
              amount={parseFloat(convertedAmount).toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
              label="Converted Amount"
              isEditable={false}
              onClick={() => {
                setSelectingField("to");
                setIsModalOpen(true);
              }}
            />
          </div>

          {/* Exchange rate info */}
          <div className="mt-[32px] px-[24px]">
            <p className="mb-[6px] text-[15px] font-medium tracking-tight text-[#9CA3AF]">
              Indicative Exchange Rate
            </p>
            {isPending || isError ? (
              <div className="h-[27px] w-[200px] animate-pulse rounded bg-gray-200" />
            ) : (
              <p className="m-0 text-[18px] font-bold text-[#111827]">
                1 {fromCurrency} = {rate.toFixed(4).replace(/\.?0+$/, "")} {toCurrency}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;

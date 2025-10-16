import React, { useEffect, useState } from "react";

function CurrencyConverter() {
  const [currencies, setCurrencies] = useState([]);
  const [fromCurrency, setFromCurrency] = useState("usd");
  const [toCurrency, setToCurrency] = useState("inr");
  const [amount, setAmount] = useState(1);
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [conversionDate, setConversionDate] = useState("");

  // Load all available currencies
  useEffect(() => {
    fetch(
      "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json"
    )
      .then((res) => res.json())
      .then((data) => {
        setCurrencies(Object.keys(data));
      })
      .catch((err) => console.error("Error loading currencies:", err));
  }, []);

  const handleConvert = async () => {
    if (!fromCurrency || !toCurrency || !amount) return;
    try {
      const res = await fetch(
        `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCurrency}.json`
      );
      const data = await res.json();
      const rate = data[fromCurrency][toCurrency];

      if (rate) {
        setConvertedAmount(amount * rate);
        setConversionDate(data.date);
      } else {
        setConvertedAmount(null);
        alert("Conversion rate not found for selected currencies!");
      }
    } catch (err) {
      console.error("Error converting:", err);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 text-gray-800">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center text-blue-600">
          🌍 Currency Converter
        </h1>

        <div className="space-y-4">
          {/* Amount Input */}
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full border p-2 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            placeholder="Enter amount"
          />

          {/* From Currency */}
          <div className="flex items-center justify-between gap-3">
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="w-1/2 border p-2 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            >
              {currencies.map((cur) => (
                <option key={cur} value={cur}>
                  {cur.toUpperCase()}
                </option>
              ))}
            </select>

            {/* To Currency */}
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="w-1/2 border p-2 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            >
              {currencies.map((cur) => (
                <option key={cur} value={cur}>
                  {cur.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          {/* Convert Button */}
          <button
            onClick={handleConvert}
            className="w-full bg-blue-500 text-white font-semibold p-2 rounded-lg hover:bg-blue-600 transition"
          >
            Convert
          </button>

          {/* Result */}
          {convertedAmount !== null && (
            <div className="text-center mt-4">
              <p className="text-lg font-medium">
                {amount} {fromCurrency.toUpperCase()} ={" "}
                <span className="text-green-600 font-bold">
                  {convertedAmount.toFixed(2)} {toCurrency.toUpperCase()}
                </span>
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Conversion date: {conversionDate}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CurrencyConverter;

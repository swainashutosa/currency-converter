import { useEffect, useState } from "react";
import "./App.css";
import useCurrencyInfo from "./Hooks/useCurrencyInfo";
import Input from "./Components/Input";


function App() {
  const [amt, setAmt] = useState("");
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

// Fetch all rates relative to a fixed base currency (e.g., USD)
  const currencyInfo = useCurrencyInfo("usd"); // always base USD
  const options = Object.keys(currencyInfo);

  // Convert function using fixed base currency
  const convert = (amount = amt, fromCurrency = from, toCurrency = to) => {
    if (
      amount !== "" &&
      currencyInfo[fromCurrency] &&
      currencyInfo[toCurrency]
    ) {
      const result =
        Number(amount) *
        (currencyInfo[toCurrency] / currencyInfo[fromCurrency]);
      setConvertedAmount(result.toFixed(2));
    }
  };

  // Auto-convert whenever amount, from, or to changes
  useEffect(() => {
  if (amt === "") {
    setConvertedAmount(0); // or "" if you prefer
  } else {
    convert();
  }
}, [amt, from, to, currencyInfo]);

  // Swap function
  const swap = () => {
    setFrom(to);
    setTo(from);
    setAmt(convertedAmount); // now amt becomes previous convertedAmount
  };
  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{ backgroundImage: "url('/digitalcurrencyimage.jpg')" }}
    >
      <div className="w-full">
        <div className="w-full max-w-md mx-auto p-6 rounded-xl bg-white/40 backdrop-blur-sm shadow-lg">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <div className="w-full mb-1">
              <Input
                label="From"
                amount={amt}
                currencyOptions={options}
                onCurrencyChange={(currency) => setFrom(currency)}
                selectCurrency={from}
                onAmountChange={(amt)=>setAmt(Number(amt) < 0 ? 0:amt)}
              />
            </div>
            <div className="flex justify-center my-3">
              <button
                type="button"
                className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                onClick={swap}
              >
                Swap
              </button>
            </div>
            <div className="w-full mt-1 mb-4">
              <Input
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={(currency)=>setTo(currency)}
                selectCurrency={to}
                amountDisable
              />
            </div>
            <button type="submit" className="w-full bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition duration-300">Convert {from.toUpperCase()} to {to.toUpperCase()}</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;

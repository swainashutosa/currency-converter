import { useId } from "react";

function Input({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable,
  className = "",
}) {
    const amountInputId=useId();
  return (
    <div className={`bg-white p-3 rounded-lg text-sm flex ${className}`}>
      <div className="w-1/2">
        <label htmlFor={amountInputId} className="text-gray-700 font-semibold mb-1 block">
          {label}
        </label>
        <input
          id={amountInputId}
          type="number"
          className="w-full p-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-white"
          placeholder="Amount"
          disabled={amountDisable}
          value={amount}
          onChange={(e) => onAmountChange && onAmountChange(e.target.value)}
        />
      </div>
      <div className="w-1/2 flex flex-wrap justify-end text-right">
        <p className="text-black/40 mb-2 w-full">Currency Type</p>
        <select
          name=""
          id=""
          className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none focus:ring-2 focus:ring-blue-400"
          value={selectCurrency}
          onChange={(e)=>onCurrencyChange && onCurrencyChange(e.target.value)}
          disabled={currencyDisable}
        >
          {
            currencyOptions.map((currency)=>(
                <option key={currency} value={currency}>{currency}</option>
            ))
          }
        </select>
      </div>
    </div>
  );
}
export default Input;

import { useState } from 'react'
import { InputBox } from './components'
import useCurrencyinfo from './hooks/useCurrencyinfo'
import './App.css'

function App() {
  const [amount,setAmount] = useState('');
  const [fromCurrency,setFromCurrency] = useState('usd');
  const [toCurrency,setToCurrency] = useState('inr');
  const [convertedAmount,setConvertedAmount] = useState('');

  const currencyinfo = useCurrencyinfo(fromCurrency);

  const options = Object.keys(currencyinfo).length > 0 ? Object.keys(currencyinfo) : ['usd', 'inr', 'eur', 'gbp', 'jpy', 'cad', 'aud', 'chf', 'cny', 'nzd'];

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setAmount(convertedAmount);
    setConvertedAmount(amount);
  };

 const convertCurrency = () => {
    if (amount && currencyinfo[toCurrency]) {
      setConvertedAmount(amount * currencyinfo[toCurrency]);
    }
  };

   return (
        <div
            className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
            style={{
                backgroundImage: `url('https://images.pexels.com/photos/534216/pexels-photo-534216.jpeg')`,
            }}
        >
            <div className="w-full">
                <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                           convertCurrency(); 
                        }}
                    >
                        <div className="w-full mb-1">
                            <InputBox
                                label="From"
                                amount={amount}
                                onAmountChange={setAmount}
                                onCurrencyChange={(currency) => setFromCurrency(currency)}
                                currencyOptions={options}
                                selectCurrency={fromCurrency}
                            />
                        </div>
                        <div className="relative w-full h-0.5">
                            <button
                                type="button"
                                onClick={swapCurrencies}
                                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                                
                            >
                                swap
                            </button>
                        </div>
                        <div className="w-full mt-1 mb-4">
                            <InputBox
                                label="To"
                                amount={convertedAmount}
                                onAmountChange={setConvertedAmount}
                                onCurrencyChange={(currency) => setToCurrency(currency)}
                                currencyOptions={options}
                                selectCurrency={toCurrency}
                                amountDisable={true}
                            />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
                            Convert {fromCurrency} to {toCurrency}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default App

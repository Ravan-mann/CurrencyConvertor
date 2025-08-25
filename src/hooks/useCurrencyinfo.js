import { useEffect,useState } from "react";

function useCurrencyinfo(currency) {
    const [data,setData] = useState({});
    useEffect(() => {
        console.log('Fetching currency data for:', currency);
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then(res => res.json())
        .then(res => {
            console.log('Currency data received:', res);
            setData(res[currency]);
        })
        .catch(err => {
            console.error("Error fetching currency data:", err);
            setData({});
        });
    },[currency])
    return data;
}
export default useCurrencyinfo;
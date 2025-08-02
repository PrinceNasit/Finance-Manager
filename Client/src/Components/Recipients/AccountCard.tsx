import ReactCountryFlag from "react-country-flag";

export default function AccountCard({id,accountType,balance,currency}:{id:number,accountType:string,balance:number,currency:string}) {
  return (
    <div className='w-[30%] h-[40%] mt-[1%] bg-white rounded-lg border border-gray-100 shadow-md p-4'>
        <h3 className='text-xl font-semibold'>{accountType}</h3>
        <p className='text-gray-600'>Balance: {balance} {currency} <ReactCountryFlag countryCode={currency.substring(0,2)}/></p>
    </div>
  )
}

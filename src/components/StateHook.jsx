import React, { useRef, useState } from 'react'

const StateHook = () => {
    const [totalDays, setTotalDays] = useState(null);
    const dateRef = useRef(null);
    const findTotalDays =() => {
        if(dateRef.current && dateRef.current.value){
            const dob = new Date(dateRef.current.value);
            const today = new Date();
            const days = today.getTime() - dob.getTime();
            const total = Math.floor(days / (1000 * 60 * 60 * 24));
            setTotalDays(total);
        }
    }
    return (
        <div className="flex items-center justify-center h-screen">
            <div className="w-52 h-52 border-2 p-2 rounded-lg">
                <h1 className="text-lg text-black font-bold">Total day's : {totalDays}</h1>
                <div className="flex flex-col space-y-2 w-full mt-3">
                    <label for="dob" className="text-sm font-bold text-gray-700">
                        Select Date
                    </label>
                    <input 
                        ref={dateRef}
                        type="date" 
                        name="dob" 
                        id="dob" 
                        className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
                    />
                </div>
                <button 
                    onClick={findTotalDays}
                    className="font-bold text-black border bg-red-600 mt-3 rounded-lg cursor-pointer w-full"
                >
                    Calculate Total day's
                </button>
            </div>
        </div>
    );
}

export default StateHook;
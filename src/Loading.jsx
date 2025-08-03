import React from "react";
import { FaSnowflake } from 'react-icons/fa';

function Loading() {
    return (
        <div className="flex flex-col justify-center items-center min-h-screen w-screen bg-gradient-to-br from-blue-100 to-blue-300">
            <FaSnowflake className="animate-spin text-blue-400 text-8xl mb-6 drop-shadow-2xl" />
            <h1 className="text-5xl font-extrabold text-blue-700 font-serif mb-3 tracking-widest">
                Loading...
            </h1>
            <p className="text-xl text-blue-500 font-mono italic">
                SnowDen@Shop
            </p>
        </div>
    );
}
 
export default Loading;

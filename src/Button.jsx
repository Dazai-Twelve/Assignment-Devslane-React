import React from "react";
function Button(props) {
  return (
    <div className="flex justify-center items-center">
    <button
      {...props}
      className="px-2 py-1 text-2xl border-2 border-green-500 rounded bg-blue-400 hover:bg-gray-600 "
    ></button>
    </div>
  );
}

export default Button;

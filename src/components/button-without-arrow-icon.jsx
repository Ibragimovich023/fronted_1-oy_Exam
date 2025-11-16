import React from "react";

export const ButtonWithoutArrowIcon = ({
  text,
  className = "",
  bgColor = "bg-primary",
  textColor = "text-white",
  border = "",
}) => {
  const baseClasses =
    "px-6 py-3 h-20 cursor-pointer rounded-[20px] font-medium text-[25px]";

  return (
    <button className={`${baseClasses} ${bgColor} ${textColor} ${border} ${className}`}>
      {text}
    </button>
  );
};

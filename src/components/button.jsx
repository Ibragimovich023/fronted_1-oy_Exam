import { ArrowRightIcon } from "../assets/icons/arrow-right-icon";

export const Button = ({
  text,
  bgcolor = "bg-primary",
  textcolor = "text-white",
  
}) => {
  const baseClasses = `
    flex items-center justify-center gap-2.5 px-6 py-4 
    rounded-2xl font-bold text-[20px] 
    transition-colors duration-300 cursor-pointer
  `;

  return (
    <button
      className={`
        ${baseClasses}
        ${bgcolor} ${textcolor}  
        
      `}
    >
      {text}
      <ArrowRightIcon />
    </button>
  );
};

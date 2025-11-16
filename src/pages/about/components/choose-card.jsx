export const ChooseCard = ({ icon, title, description }) => {
  return (
    <div className="w-[260px] h-[340px] bg-white rounded-[30px] shadow-md flex flex-col items- justify-center p-5 text-center transition-transform duration-300 hover:scale-105">
      
      <div className="w-20 h-20 rounded-[20px] bg-yellow-100 flex items-center justify-center mb-5">
        {icon}
      </div>

      <h3 className="text-primary font-semibold text-lg mb-2">
        {title}
      </h3>

      <p className="text-text-dark font-open-sans text-sm">
        {description}
      </p>
    </div>
  );
};

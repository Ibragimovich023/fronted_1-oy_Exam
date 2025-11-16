export const ProductCard = ({ img, name }) => {
    return (
        <div className="w-[350px] bg-primary rounded-[20px] p-2">
            <div className="w-full aspect-square rounded-[20px] overflow-hidden bg-white">
                <img 
                    src={img} 
                    alt={name}
                    className="w-full h-full object-cover"
                />
            </div>
            <p className="pt-6 pb-4 font-medium text-white text-[25px] text-center">
                {name}
            </p>
        </div>
    );
};
import { Link } from "react-router-dom";
import { LineIcon } from "../assets/icons/line-icon";
import { StarsIcon } from "../assets/icons/stars-icon";

export const ProductCard = ({ id, name, type, price, oldPrice, img }) => {
  return (
    <Link
      to={`/products/${id}`}
      className="
        block relative w-[320px] h-[500px]
        bg-bg-light shadow-xl rounded-[28px]
        hover:-translate-y-1 hover:shadow-2xl 
        transition-all duration-300
      "
    >
      {/* Badge */}
      <div
        className="
          absolute top-[22px] left-[22px]
          bg-primary text-white text-[13px] font-medium
          w-[70px] h-[30px]
          rounded-md flex items-center justify-center
          shadow-md
        "
      >
        {type}
      </div>

      {/* Image */}
      <img
        src={img}
        alt={name}
        className="
          w-full h-[300px] mt-[61px]
          object-cover rounded-t-[28px]
        "
      />

      {/* Content */}
      <div className="px-5 py-4">
        <h3 className="text-[19px] font-semibold text-primary mb-3 leading-6">
          {name}
        </h3>

        <div className="mb-2">
          <LineIcon />
        </div>

        <div className="flex justify-between items-center">
          {/* Prices */}
          <div className="flex gap-2 items-center text-[18px]">
            {oldPrice && (
              <span className="text-gray-400 line-through text-[16px]">
                {oldPrice}
              </span>
            )}
            <span className="text-primary font-bold text-[20px]">
              {price}
            </span>
          </div>

          <StarsIcon />
        </div>
      </div>
    </Link>
  );
};

import { InstagramIcon } from "../../../assets/icons/instagram-icon";
import { FaceBookIcon } from "../../../assets/icons/facebook-icon";
import { TwitterIcon } from "../../../assets/icons/twitter-icon";

export const PeopleCard = ({ img, fullName, type }) => {
  return (
    <div className="w-[720px] h-[610px] flex flex-col bg-white rounded-[70px] shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
      
      <img
        src={img}
        alt={fullName}
        className="w-full h-[480px] object-cover rounded-b-none rounded-t-[30px]"
      />

      <div className="flex justify-center items-center p-4 w-full">
        <div className="flex flex-col items-start">
          <p className="text-primary font-extrabold text-[24px]">{fullName}</p>
          <p className="text-green font-yellowtail text-[20px]">{type}</p>
        </div>
      </div>
    </div>
  );
};

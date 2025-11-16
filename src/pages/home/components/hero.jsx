import introBgImg from "../../../assets/images/intro.png";
import { Button } from "../../../components/button";

export const Hero = () => {
    return (
        <div
            className="h-[898px]"
            style={{ backgroundImage: `url(${introBgImg})` }}
        >
            <div className="w-[530px] py-[246px] pl-[162px]">
                <p className="text-green font-normal text-[24px] font-yellowtail mb-2">
                    100% Natural Food
                </p>
                <h1 className="text-primary font-extrabold text-[70px] leading-[1.2] w-[530px] pb-[23px]">
                    Choose the best <br /> healthier way <br /> of life
                </h1>

                <Button
                    text="Explore Now"
                    textcolor="text-primary"
                    bgcolor="bg-second-primary"
                    
                />
            </div>
        </div>
    );
};

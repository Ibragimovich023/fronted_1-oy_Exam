import { Hero } from "./components/hero";
import { MiniHero } from "./components/mini-hero";
import { OfferSection } from "./components/offer-section";
import { OurProducts } from "./components/our-products";
import aboutUsImg from "../../assets/images/about-us.png";
import { AboutUsIcon } from "../../assets/icons/about-us-icon.jsx";
import { AboutUsIcon2 } from "../../assets/icons/about-use-icon2.jsx";
import { Button } from "../../components/button.jsx";
import ecoBanner from "../../assets/images/eco-banner.svg";
import bgImgLeft from "../../assets/images/customer-left.png";
import bgImgRight from "../../assets/images/customer-right.png";
import customerAvatar from "../../assets/images/customer-avatar.png";
import { StarsIcon } from "../../assets/icons/stars-icon";
import { CustomerDotIcons } from "../../assets/icons/customer-dot-icons";
import organicJuice from "../../assets/images/organic-juice.png";
import organicFoods from "../../assets/images/organic-food.png";
import nootCookis from "../../assets/images/noots-cookis.png";
import { ButtonWithoutArrowIcon } from "../../components/button-without-arrow-icon.jsx";
import newsBanner from "../../assets/images/news-banner.png";
import newsBanner2 from "../../assets/images/news-banner2.png";
import { NewsPersonIcon } from "../../assets/icons/news-person-icon.jsx";

export const Home = () => {
    return (
        <div className="container">
            <Hero />
            <MiniHero />

            <div className="bg-bg-light flex py-[75px]">
                <div className="pl-[105px]">
                    <img src={aboutUsImg} alt="About us" />
                </div>

                <div className="flex-1 pt-[95px] pr-[260px]">
                    <p className="font-yellowtail text-green text-[36px] pb-2">
                        About Us
                    </p>

                    <p className="font-extrabold text-[50px] text-primary pb-3.5 leading-[120%]">
                        We Believe in Working Accredited Farmers
                    </p>

                    <p className="font-open-sans text-[18px] text-text-dark leading-[165%] pb-8 w-[720px]">
                        Simply dummy text of the printing and typesetting
                        industry. Lorem had ceased to been the industry's
                        standard dummy text ever since the 1500s, when an
                        unknown printer took a galley.
                    </p>

                    <div className="space-y-8">
                        <div className="flex gap-[19px]">
                            <AboutUsIcon className="w-[101px] h-[101px]" />
                            <div className="w-[444px]">
                                <p className="font-extrabold text-[25px] text-primary pb-[7px]">
                                    Organic Foods Only
                                </p>
                                <p className="font-open-sans text-[18px] text-text-dark leading-[150%]">
                                    Simply dummy text of the printing and
                                    typesetting industry. Lorem Ipsum
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-[19px]">
                            <AboutUsIcon2 className="w-[101px] h-[101px]" />
                            <div className="w-[444px]">
                                <p className="font-extrabold text-[25px] text-primary pb-[7px]">
                                    Quality Standards
                                </p>
                                <p className="font-open-sans text-[18px] text-text-dark leading-[150%]">
                                    Simply dummy text of the printing and
                                    typesetting industry. Lorem Ipsum
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="pt-10">
                        <Button text="Shop Now" textcolor="text-white" bgcolor="bg-primary" />
                    </div>
                </div>
            </div>

            <OurProducts />

            <div className="h-[1267px] flex justify-center pt-[px]">
                <div>
                    <img src={bgImgLeft} alt="" />
                </div>

                <div className="w-[1108px] h-[938px] flex flex-col items-center pt-[124px]">
                    <p className="font-yellowtail text-[36px] text-green text-center">
                        Testimonial
                    </p>

                    <h2 className="text-primary font-extrabold text-[50px] text-center pt-2">
                        What Our Customer Saying?
                    </h2>

                    <div className="w-[780px] h-[347px] pt-[60px] flex flex-col items-center">
                        <img
                            className="h-[115px] w-[115px] rounded-full"
                            src={customerAvatar}
                            alt=""
                        />

                        <span className="pt-5">
                            <StarsIcon />
                        </span>

                        <p className="pt-[25px] leading-[165%] text-[18px] font-open-sans text-text-dark text-center">
                            Simply dummy text of the printing and typesetting
                            industry. Lorem Ipsum simply dummy <br />text of the
                            printing and typesetting industry. Lorem Ipsum has
                            been.
                        </p>

                        <h1 className="text-primary font-semibold text-[45px] text-center pt-7">
                            Sara Taylor
                        </h1>

                
                    </div>

                    <div className="w-[1108px] border-t border- my-30"></div>

                    <div className="w-[1030px] h-[211px] flex gap-[62px]">
                        <div className="rounded-full border border-green h-[211px] w-[211px] bg-[#f1f1f1] flex flex-col items-center justify-center">
                            <p className="font-extrabold text-center text-[50px] text-primary">100%</p>
                            <p className="font-semibold text-center text-[18px] font-open-sans text-primary">Organic</p>
                        </div>

                        <div className="rounded-full border border-green h-[211px] w-[211px] bg-[#f1f1f1] flex flex-col items-center justify-center">
                            <p className="font-extrabold text-center text-[50px] text-primary">285</p>
                            <p className="font-semibold text-center text-[18px] font-open-sans text-primary">Active Product</p>
                        </div>

                        <div className="rounded-full border border-green h-[211px] w-[211px] bg-[#f1f1f1] flex flex-col items-center justify-center">
                            <p className="font-extrabold text-center text-[50px] text-primary">350+</p>
                            <p className="font-semibold text-center text-[18px] font-open-sans text-primary">Organic Orchands</p>
                        </div>

                        <div className="rounded-full border border-green h-[211px] w-[211px] bg-[#f1f1f1] flex flex-col items-center justify-center">
                            <p className="font-extrabold text-center text-[50px] text-primary">25+</p>
                            <p className="font-semibold text-center text-[18px] font-open-sans text-primary">Years of Farming</p>
                        </div>
                    </div>
                </div>

                <div>
                    <img src={bgImgRight} alt="" />
                </div>
            </div>

            <OfferSection />

            <div className="relative">
                <div className="flex items-start">
                    <img className="w-[952px]" src={ecoBanner} alt="Eco Banner" />

                    <div className="absolute right-[210px] w-[789px] rounded-[30px] ml-[52px] mt-[100px] bg-white">
                        <div className="w-[700px] py-[77px] pl-[52px]">
                            <p className="font-yellowtail text-green text-[36px]">
                                Eco Friendly
                            </p>
                            <h2 className="text-primary font-extrabold text-[50px] pt-2">
                                Econis is a Friendly  Organic Store
                            </h2>

                            <div className="pt-9">
                                <p className="text-primary font-medium text-[25px]">
                                    Start with Our Company First
                                </p>
                                <p className="text-text-dark font-open-sans text-[18px] pt-2 leading-[165%]">
                                    Sed ut perspiciatis unde omnis iste natus
                                    error sit voluptat accusantium doloremque
                                    laudantium. Sed ut perspiciatis.
                                </p>
                            </div>

                            <div className="pt-9">
                                <p className="text-primary font-medium text-[25px]">
                                    Learn How to Grow Yourself
                                </p>
                                <p className="text-text-dark font-open-sans text-[18px] pt-2 ">
                                    Sed ut perspiciatis unde omnis iste natus
                                    error sit voluptat accusantium doloremque
                                    laudantium. Sed ut perspiciatis.
                                </p>
                            </div>

                            <div className="pt-9">
                                <p className="text-primary font-medium text-[25px]">
                                    Farming Strategies of Today
                                </p>
                                <p className="text-text-dark font-open-sans text-[18px] pt-2 ">
                                    Sed ut perspiciatis unde omnis iste natus
                                    error sit voluptat accusantium doloremque
                                    laudantium. Sed ut perspiciatis.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="h-[957px] bg-[#f1f8f4]">
                <div className="h-[583px] flex gap-[42px] pt-[187px]">
                    <div
                        className="w-[612px] h-[583px] bg-cover bg-center relative"
                        style={{ backgroundImage: `url(${organicJuice})` }}
                    >
                        <div className="absolute inset-0 flex justify-center items-center">
                            <ButtonWithoutArrowIcon
                                className="w-[320px] h-24"
                                text="Organic Juice"
                                bgColor="bg-white"
                                textColor="text-primary"
                            />
                        </div>
                    </div>

                    <div
                        className="w-[612px] h-[583px] bg-cover bg-center relative"
                        style={{ backgroundImage: `url(${organicFoods})` }}
                    >
                        <div className="absolute inset-0 flex justify-center items-center">
                            <ButtonWithoutArrowIcon
                                className="w-[320px] h-24"
                                text="Organic Foods"
                                bgColor="bg-white"
                                textColor="text-primary"
                            />
                        </div>
                    </div>

                    <div
                        className="w-[612px] h-[583px] bg-cover bg-center relative"
                        style={{ backgroundImage: `url(${nootCookis})` }}
                    >
                        <div className="absolute inset-0 flex justify-center items-center">
                            <ButtonWithoutArrowIcon
                                className="w-[320px] h-24"
                                text="Nuts Cookis"
                                bgColor="bg-white"
                                textColor="text-primary"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-full h-[815px] pt-[177px] pb-[185px] px-[260px]">
                <div className="w-full max-w-[1400px] h-[116px] flex justify-between items-center mx-auto">
                    <div className="flex flex-col">
                        <p className="font-yellowtail text-green text-[36px] pb-2">
                            News
                        </p>
                        <h2 className="font-extrabold text-[50px] text-primary">
                            Discover weekly content about <br /> organic food, &
                            more
                        </h2>
                    </div>

                    <div className="flex items-center pt-[95px]">
                        <Button
                            text="More News"
                            bgcolor="bg-[#274C5B]"
                            textcolor="text-white"
                            className="w-[220px] h-20"
                            
                        />
                    </div>
                </div>

                <div className="h-[592px] gap-[46px] flex pt-[68px]">
                    <div className="w-[677px] relative">
                        <img
                            src={newsBanner}
                            alt="news banner"
                            className="rounded-[30px]"
                        />

                        <div className="absolute top-[43px] left-8 w-[82px] h-[82px] rounded-full bg-white flex flex-col items-center justify-center shadow-lg z-10">
                            <p className="text-primary font-extrabold text-[20px] text-center">25</p>
                            <p className="text-primary font-extrabold text-[20px] text-center">Nov</p>
                        </div>

                        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[80%] h-[330px] bg-white rounded-[30px] shadow-lg z-0">
                            <div className="w-[500px] h-[225px] pt-[46px] pb-[15px] px-[57px] flex flex-col justify-between">
                                <div>
                                    <div className="w-[137px] h-[21px] flex gap-2">
                                        <NewsPersonIcon />
                                        <p className="text-primary text-[18px]">By Rachi Card</p>
                                    </div>

                                    <p className="font-extrabold text-[25px] text-primary pt-[15px]">
                                        The Benefits of Vitamin D & How to Get It
                                    </p>
                                    <p className="pt-0.5 text-[18px] text-text-dark leading-[165%] font-open-sans">
                                        Simply dummy text of the printing and
                                        typesetting industry. Lorem Ipsum
                                    </p>
                                    <br />
                                </div>

                                <Button
                                    text="Read More"
                                    bgcolor="bg-second-primary"
                                    textcolor="text-[#274C5B]"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="w-[677px] relative">
                        <img
                            src={newsBanner2}
                            alt="news banner"
                            className="rounded-[30px]"
                        />

                        <div className="absolute top-[43px] left-8 w-[82px] h-[82px] rounded-full bg-white flex flex-col items-center justify-center shadow-lg z-10">
                            <p className="text-primary font-extrabold text-[20px] text-center">25</p>
                            <p className="text-primary font-extrabold text-[20px] text-center">Nov</p>
                        </div>

                        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[80%] h-[330px] bg-white rounded-[30px] shadow-lg z-0">
                            <div className="w-[500px] h-[225px] pt-[46px] pb-[15px] px-[57px] flex flex-col justify-between">
                                <div>
                                    <div className="w-[137px] h-[21px] flex gap-2">
                                        <NewsPersonIcon />
                                        <p className="text-primary text-[18px]">By Rachi Card</p>
                                    </div>

                                    <p className="font-extrabold text-[25px] text-primary pt-[15px]">
                                        Our Favourite Summertime Tommeto
                                    </p>
                                    <p className="pt-0.5 text-[18px] text-text-dark leading-[165%] font-open-sans">
                                        Simply dummy text of the printing and
                                        typesetting industry. Lorem Ipsum
                                        
                                    </p>
                                    <br />
                                </div>

                                <Button
                                    text="Read More"
                                    bgcolor="bg-second-primary"
                                    textcolor="text-[#274C5B]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
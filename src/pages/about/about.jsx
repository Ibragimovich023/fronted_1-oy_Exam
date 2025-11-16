import banner from "../../assets/images/about-banner.png";
import introImg from "../../assets/images/about-intro.png";
import { AboutIntroIcon } from "../../assets/icons/about-intro-icon";
import { AboutIntroIcon2 } from "../../assets/icons/about-intro-icon2";
import { Button } from "../../components/button";
import { AboutChooseIcon } from "../../assets/icons/about-choose-icon";
import AboutIntroBanner from "../../assets/images/about-intro-banner.png";
import { ChooseCard } from "./components/choose-card";
import { ChooseNatureIcon } from "../../assets/icons/choose-nature-icon";
import { ChoosePhoneIcon } from "../../assets/icons/choose-phone-icon";
import { ChooseWalletIcon } from "../../assets/icons/choose-wallet-icon";
import { PeopleCard } from "./components/people-card";
import people1 from "../../assets/images/people1.png";
import people2 from "../../assets/images/people2.png";
import people3 from "../../assets/images/people3.png";
import food1 from "../../assets/images/food.png";
import food2 from "../../assets/images/food2.png";
import food3 from "../../assets/images/food3.png";
import food4 from "../../assets/images/food4.png";
import { ProductCard } from "./components/product-card";

export const About = () => {
    const chooseCards = [
        {
            icon: <ChooseWalletIcon />,
            title: "Return Policy",
            description:
                "Simply dummy text of the printing and typesetting industry.",
        },
        {
            icon: <ChooseNatureIcon />,
            title: "100% Fresh",
            description:
                "Simply dummy text of the printing and typesetting industry.",
        },
        {
            icon: <ChoosePhoneIcon />,
            title: "Support 24/7",
            description:
                "Simply dummy text of the printing and typesetting industry.",
        },
        {
            icon: <ChooseWalletIcon />,
            title: "Secured Payment",
            description:
                "Simply dummy text of the printing and typesetting industry.",
        },
    ];

    const experts = [
        { fullName: "Giovani Bacardo", type: "Farmer", img: people1 },
        { fullName: "Marianne Loreno", type: "Designer", img: people2 },
        { fullName: "Riga Pelore", type: "Farmer", img: people3 },
    ];

    const products = [
        {
            img: food1,
            name: "Spicy",
        },

        {
            img: food2,
            name: "Nuts & Feesd",
        },
        {
            img: food3,
            name: "Fruits",
        },
        {
            img: food4,
            name: "Vegetable",
        },
    ];

    return (
        <div className="container mx-auto">
            <img src={banner} className="w-full h-[450px]" alt="Banner" />

            <div className="flex items-start gap-[71px] mt-10 w-full max-w-[1660px] mx-auto">
                <img
                    src={introImg}
                    className="w-[900px] object-contain pt-[100px]"
                    alt="Intro"
                />

                <div className="w-[675px] flex flex-col pt-[120px]">
                    <p className="font-yellowtail text-green text-[36px]">
                        About Us
                    </p>

                    <p className="text-primary font-extrabold text-[50px] pt-2">
                        We do Creative <br /> Things for Success
                    </p>

                    <p className="text-text-dark text-[18px] font-open-sans leading-[165%] pt-4">
                        Simply dummy text of the printing and typesetting
                        industry. Lorem had ceased to been the industry's
                        standard dummy text ever since the 1500s, when an
                        unknown printer took a galley. <br /> <br /> Simply
                        dummy text of the printing and typesetting industry.
                        Lorem had ceased to been the industry's standard dummy
                        text ever since the 1500s, when an unknown printer took
                        a galley.
                    </p>

                    <div className="flex gap-[65px] mt-12">
                        <div className="flex items-center gap-4">
                            <AboutIntroIcon />
                            <p className="font-medium text-[20px] text-primary">
                                Modern Agriculture Equipment
                            </p>
                        </div>

                        <div className="flex items-center gap-4">
                            <AboutIntroIcon2 />
                            <p className="font-medium text-[20px] text-primary">
                                No growth hormones are used
                            </p>
                        </div>
                    </div>

                    <div className="mt-[50px]">
                        <Button
                            text="Explore More"
                            bgcolor="bg-primary"
                            hoverBg="hover:bg-second-primary"
                            
                        />
                    </div>
                </div>
            </div>

            <div className="h-[1429px] bg-bg-light flex flex-col justify-center items-center">
                <div className="w-[1400px] h-[1050px] mx-[260px] flex">
                    <div className="h-[624px] flex gap-[51px]">
                        <div className="w-[671px] h-[624px]">
                            <p className="font-yellowtail text-green text-[36px]">
                                Why Choose us?
                            </p>

                            <p className="text-primary font-extrabold text-[50px] pl-1.5">
                                We do not buy from the <br /> open market &
                                traders.
                            </p>

                            <p className="pt-[30px] text-text-dark font-open-sans leading-[165%] text-[18px]">
                                Simply dummy text of the printing and
                                typesetting industry. Lorem had ceased to been
                                the industry's standard the 1500s, when an
                                unknown
                            </p>

                            <div className="w-[486px] flex flex-col gap-6 pt-8">
                                <div className="flex flex-col gap-2">
                                    <div className="w-[339px] h-[81px] bg-[#ececec] rounded-[49px] flex items-center justify-center py-4 px-6">
                                        <AboutChooseIcon />
                                        <p className="text-primary font-medium text-[20px] pl-3">
                                            100% Natural Product
                                        </p>
                                    </div>
                                    <p className="text-text-dark font-open-sans leading-[165%] text-[18px] pl-[60px]">
                                        Simply dummy text of the printing and
                                        typesetting industry Lorem Ipsum
                                    </p>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <div className="w-[339px] h-[81px] bg-[#ececec] rounded-[49px] flex items-center justify-center py-4 px-6">
                                        <AboutChooseIcon />
                                        <p className="text-primary font-medium text-[20px] pl-3">
                                            Increases resistance
                                        </p>
                                    </div>
                                    <p className="text-text-dark font-open-sans leading-[165%] text-[18px] pl-[60px]">
                                        Filling, and temptingly healthy, our
                                        Biona Organic Granola with Wild Berries
                                        is just the thing
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-10">
                            <img
                                src={AboutIntroBanner}
                                alt="About Intro Banner"
                            />
                        </div>
                    </div>
                </div>

                <div className="w-[1118px] h-[335px] gap-[30px] flex justify-center items-center mt-[-250px]">
                    {chooseCards.map((card, index) => (
                        <ChooseCard
                            key={index}
                            icon={card.icon}
                            title={card.title}
                            description={card.description}
                        />
                    ))}
                </div>
            </div>

            <div className="w-[1401px] h-[841px] mt-[177px] text-center mx-[260px]">
                <p className="font-yellowtail text-green text-[36px]">Team</p>
                <p className="text-primary font-extrabold text-[50px]">
                    Our Organic Experts
                </p>

                <div className="w-[952px] p-4 mx-auto">
                    <p className="text-text-dark font-open-sans text-[18px] leading-[165%]">
                        Simply dummy text of the printing and typesetting
                        industry. Lorem had ceased to been the industry's
                        standard dummy text ever since the 1500s, when an
                        unknown printer took a galley.
                    </p>
                </div>

                <div className="h-[615px] flex gap-[27px] pt-[42px]">
                    {experts.map((member, index) => (
                        <PeopleCard
                            key={index}
                            fullName={member.fullName}
                            type={member.type}
                            img={member.img}
                        />
                    ))}
                </div>
            </div>

            <div className="h-[892px] bg-primary mt-[202px] flex items-center justify-center">
                <div className="w-[1400px] max-w-full text-center pt-20 mx-auto">
                    <p className="font-yellowtail text-[36px] text-green">
                        About Us
                    </p>
                    <p className="text-white font-extrabold text-[50px]">
                        What We Offer for You
                    </p>

                    <div className="h-[367px] flex justify-center gap-[21px] pt-[33px] flex-wrap">
                        {products.map((product, index) => (
                            <ProductCard
                                key={index}
                                img={product.img}
                                name={product.name}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

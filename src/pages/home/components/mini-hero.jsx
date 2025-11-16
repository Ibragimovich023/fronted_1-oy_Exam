import secondSectionImg from "../../../assets/images/second-section.png";
import secondSectionImg2 from "../../../assets/images/second-section2.png";

export const MiniHero = () => {
    return (
        <section className="py-20">
            <div className="max-w-[1400px] mx-auto flex flex-wrap justify-center gap-8">
                
                {/* Card 1 */}
                <div
                    className="w-[680px] h-[360px] bg-cover bg-center rounded-2xl flex items-center"
                    style={{ backgroundImage: `url(${secondSectionImg})` }}
                >
                    <div className="pl-10">
                        <p className="font-yellowtail text-white text-[34px]">
                            Natural!!
                        </p>
                        <h2 className="text-white font-extrabold text-[38px] leading-snug">
                            Get Garden <br /> Fresh Fruits
                        </h2>
                    </div>
                </div>

                {/* Card 2 */}
                <div
                    className="w-[680px] h-[360px] bg-cover bg-center rounded-2xl flex items-center"
                    style={{ backgroundImage: `url(${secondSectionImg2})` }}
                >
                    <div className="pl-10">
                        <p className="font-yellowtail text-green text-[34px]">
                            Offer!!
                        </p>
                        <h2 className="text-primary font-extrabold text-[38px] leading-snug">
                            Get 10% off <br /> on Vegetables
                        </h2>
                    </div>
                </div>

            </div>
        </section>
    );
};

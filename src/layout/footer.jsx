import footerBanner from "../assets/images/footer-banner.png";
import { ButtonWithoutArrowIcon } from "../components/button-without-arrow-icon";
import logo from "../assets/images/logo.svg";
import { InstagramIcon } from "../assets/icons/instagram-icon";
import { FaceBookIcon } from "../assets/icons/facebook-icon";
import { TwitterIcon } from "../assets/icons/twitter-icon";
import { PinterestIcon } from "../assets/icons/pinterest-icon";

export const Footer = () => {
    return (
        <footer className="container">
            <div className="mt-[225px] mx-[260px]">
                <div
                    className="w-[1400px] h-[323px] rounded-3xl bg-cover bg-center flex items-center justify-center shadow-xl overflow-hidden relative"
                    style={{ backgroundImage: `url(${footerBanner})` }}
                >
                    <div className="absolute inset-0 bg-blue bg-opacity-20"></div>
                    <div className="relative z-10 w-[1200px] text-center">
                        <h2 className="font-extrabold text-[50px] text-white leading-tight mb-4">
                            Subscribe to our Newsletter
                        </h2>
                        <p className="text-white text-[16px] mb-6 opacity-95">
                            Get exclusive organic products updates delivered to your inbox
                        </p>
                        <div className="flex items-center justify-center gap-3 max-w-[550px] mx-auto">
                            <input
                                type="email"
                                placeholder="Your Email Address"
                                className="flex-1 h-[70px] rounded-2xl bg-white px-6 text-[16px] placeholder:text-gray-400 outline-none shadow-lg"
                            />
                            <ButtonWithoutArrowIcon
                                text="Subscribe"
                                bgColor="bg-primary"
                                textColor="text-white"
                                className="h-[70px] px-10 shadow-lg"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-[70px] mx-[260px]">
                <div className="grid grid-cols-4 gap-16 pb-16">
                    <div className="col-span-1">
                        <img src={logo} className="h-[60px] mb-5" alt="Logo" />
                        <p className="text-[15px] leading-relaxed text-text-dark font-open-sans mb-6">
                            Simply dummy text of the printing and typesetting industry.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-bold text-[24px] text-primary mb-6">
                            Quick Links
                        </h3>
                        <ul className="space-y-3">
                            <li className="text-text-dark font-open-sans text-[16px] cursor-pointer">About</li>
                            <li className="text-text-dark font-open-sans text-[16px] cursor-pointer">Shop</li>
                            <li className="text-text-dark font-open-sans text-[16px] cursor-pointer">Product</li>
                            <li className="text-text-dark font-open-sans text-[16px] cursor-pointer">Blog</li>
                            <li className="text-text-dark font-open-sans text-[16px] cursor-pointer">Contact</li>
                        </ul>
                    </div>

                    {/* Utility Pages */}
                    <div>
                        <h3 className="font-bold text-[24px] text-primary mb-6">
                            Utility Pages
                        </h3>
                        <ul className="space-y-3">
                            <li className="text-text-dark font-open-sans text-[16px] cursor-pointer">Style Guide</li>
                            <li className="text-text-dark font-open-sans text-[16px] cursor-pointer">404 Not Found</li>
                            <li className="text-text-dark font-open-sans text-[16px] cursor-pointer">Password Protected</li>
                            <li className="text-text-dark font-open-sans text-[16px] cursor-pointer">Licenses</li>
                            <li className="text-text-dark font-open-sans text-[16px] cursor-pointer">Changelog</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-[24px] text-primary mb-6">
                            Contact Us
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <p className="font-bold text-[16px] text-text-dark mb-1">Email</p>
                                <p className="text-text-dark font-open-sans text-[15px]">
                                    needhelp@Organia.com
                                </p>
                            </div>
                            <div>
                                <p className="font-bold text-[16px] text-text-dark mb-1">Phone</p>
                                <p className="text-text-dark font-open-sans text-[15px]">
                                    666 888 888
                                </p>
                            </div>
                            <div>
                                <p className="font-bold text-[16px] text-text-dark mb-1">Address</p>
                                <p className="text-text-dark font-open-sans text-[15px]">
                                    88 road, Brooklyn Street, USA
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </footer>
    );
};
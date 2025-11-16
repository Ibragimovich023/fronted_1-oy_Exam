import { useParams } from "react-router-dom";
import banner from "../../assets/images/shop-single-banner.png";
import { productsData } from "../../data/data";
import { StarsIcon } from "../../assets/icons/stars-icon";
import { ButtonWithoutArrowIcon } from "../../components/button-without-arrow-icon";
import { Button } from "../../components/button";
import { ProductCard } from "../../components/product-card";
import React from "react";

export const ShopSingle = () => {
    const { id } = useParams();
    const product = productsData.find((item) => item.id == id);
    
    React.useEffect(() => {
        window.scrollTo(10, 10);
    }, []);

    if (!product) {
        return (
            <div className="container py-20 text-center">
                <h1 className="text-4xl font-bold text-red-500">
                    Product Not Found
                </h1>
            </div>
        );
    }

    return (
        <div className="container">
            <div
                className="h-[450px] bg-cover bg-center"
                style={{ backgroundImage: `url(${banner})` }}
            >
                <h1 className="font-extrabold text-[70px] text-primary text-center pt-[188px]">
                    Shop Single
                </h1>
            </div>

            <div className="w-full flex gap-[88px] mt-[133px] justify-center">
                <div className="w-[591px] h-[563px] bg-bg-light rounded-[30px] overflow-hidden">
                    <img
                        src={product.img}
                        className="w-full h-full object-cover"
                        alt={product.name}
                    />
                </div>

                <div className="w-[658px]">
                    <h2 className="font-semibold text-[40px] text-primary pb-2">
                        {product.name}
                    </h2>

                    <StarsIcon />

                    <div className="flex items-center gap-3 pt-4">
                        {product.oldPrice && (
                            <p className="text-gray-400 line-through text-[20px]">
                                {product.oldPrice}
                            </p>
                        )}
                        <p className="text-primary font-bold text-[28px]">
                            {product.price}
                        </p>
                    </div>

                    <p className="font-open-sans text-[18px] text-text-dark pt-4">
                        {product.description}
                    </p>

                    <div className="pt-[35px] flex items-center gap-5">
                        <p className="text-primary font-bold text-[20px]">
                            Quantity:
                        </p>

                        <div className="flex items-center border border-primary rounded-2xl overflow-hidden bg-white h-16">
                            <button className="w-14 h-full flex items-center justify-center text-primary font-bold text-[24px] hover:bg-gray-100 transition-colors">
                                -
                            </button>
                            <span className="w-16 h-full flex items-center justify-center text-primary font-semibold text-[18px] border-x border-primary">
                                1
                            </span>
                            <button className="w-14 h-full flex items-center justify-center text-primary font-bold text-[24px] hover:bg-gray-100 transition-colors">
                                +
                            </button>
                        </div>

                        <Button
                            text="Add To Cart"
                            bgcolor="bg-primary"
                            className="w-[213px] h-16"
                            hoverBg="hover:bg-second-primary"
                            hoverText="hover:text-primary"
                            textcolor="text-white"
                        />
                    </div>
                </div>
            </div>

            <div className="w-[1137px] mx-auto mt-10">
                <div className="flex w-[792px] h-20 gap-5 mx-auto">
                    <ButtonWithoutArrowIcon
                        text="Product Description"
                        textColor="text-white"
                    />

                    <ButtonWithoutArrowIcon
                        text="Additional Info"
                        textColor="text-primary"
                        bgColor="bg-bg-soft"
                        className="w-[309px] h-20"
                    />
                </div>

                <div className="w-[1137px] h-[90px] text-center">
                    <p className="pt-[27px] text-text-dark font-open-sans leading-[165%] text-[18px] mx-auto w-[900px]">
                        Welcome to the world of natural and organic. Here you
                        can discover the bounty of nature. We have grown on the
                        principles of health, ecology, and care. We aim to give
                        our customers a healthy chemical-free meal for perfect
                        nutrition. It offers about 8 10% carbs. Simple sugars —
                        such as glucose and fructose — make up 70% and 80% of
                        the carbs in raw.
                    </p>
                </div>
            </div>

            <div className="w-[1400px] h-[582px] my-[140px] mx-[260px]">
                <p className="text-primary font-extrabold text-[50px] text-center pb-10">
                    Related Products
                </p>

                <div className="h-[483px]  gap-5 grid grid-cols-4">
                    {productsData.slice(0, 4).map((product) => (
                        <ProductCard
                            key={product.id}
                            description={product.description}
                            img={product.img}
                            id={product.id}
                            name={product.name}
                            oldPrice={product.oldPrice}
                            price={product.price}
                            type={product.type}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};
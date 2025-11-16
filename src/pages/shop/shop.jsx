import banner from "../../assets/images/shop-banner.png";
import { ProductCard } from "../../components/product-card";
import { productsData } from "../../data/data.js";

export const Shop = () => {
    return (
        <div className="container">
            <img 
                src={banner} 
                alt="Shop Banner" 
                className="w-full h-auto object-cover"
            />

            <div className="max-w-[1400px] mx-auto px-[260px] mt-[90px] text">
                <h2 className="text-primary font-extrabold text-[50px] mb-12">
                    Shop Page
                </h2>
            </div>

            <div className="container">
                <div className="w-[1400px] h-[1529px] grid grid-cols-4 gap-5 mt-[90px] mx-[260px]">
                    {productsData.map((product) => (
                        <ProductCard
                            key={product.id}
                            id={product.id}
                            img={product.img}
                            name={product.name}
                            price={product.price}
                            oldPrice={product.oldPrice}
                            type={product.type}
                            description={product.description}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};
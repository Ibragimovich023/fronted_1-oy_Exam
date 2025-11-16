import { Button } from "../../../components/button";
import { ProductCard } from "../../../components/product-card";
import { productsData } from "../../../data/data";

export const OurProducts = () => {
    return (
        <section className="container py-24">
            <div className="max-w-[1400px] mx-auto flex flex-col items-center">

                <div className="text-center mb-16">
                    <p className="font-yellowtail text-green text-[32px] mb-2">
                        Categories
                    </p>
                    <h2 className="font-extrabold text-primary text-[48px] leading-tight">
                        Our Products
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
                    {productsData.map((product) => (
                        <ProductCard
                            key={product.id}
                            id={product.id}
                            name={product.name}
                            type={product.type}
                            description={product.description}
                            img={product.img}
                            oldPrice={product.oldPrice}
                            price={product.price}
                        />
                    ))}
                </div>

                <div className="pt-14">
                    <Button
                        text="Load More"
                        bgcolor="bg-primary"
                        textcolor="text-white"
                        className="w-[200px] h-[70px]"
                    />
                </div>
            </div>
        </section>
    );
};

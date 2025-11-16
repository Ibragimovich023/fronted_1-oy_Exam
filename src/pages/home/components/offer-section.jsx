import { Button } from "../../../components/button";
import { ProductCard } from "../../../components/product-card";
import { productsData } from "../../../data/data";

export const OfferSection = () => {
    return (
        <section className="bg-primary py-[200px] mt-[]">
            <div className="max-w-[1400px] mx-auto px-4">
                
                <div className="flex items-end justify-between">
                    <div>
                        <p className="font-yellowtail text-green text-[34px] mb-2">
                            Offer
                        </p>
                        <h2 className="font-extrabold text-[48px] text-white leading-tight">
                            We Offer Organic For You
                        </h2>
                    </div>

                    <Button
                        text="View All Products"
                        textcolor="text-primary"
                        bgcolor="bg-second-primary"
                        className="w-[300px] h-[70px]"
                    />
                </div>

                <div className="pt-14 flex flex-wrap justify-center gap-6">
                    {productsData.slice(0, 4).map((product) => (
                        <ProductCard
                            key={product.id}
                            id={product.id}
                            name={product.name}
                            img={product.img}
                            price={product.price}
                            oldPrice={product.oldPrice}
                            type={product.type}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
};

import Card from "./Card"

function Shop(){
    const l = [1,2,3,4,5,6]
    return (
        <div id="shop" className="w-3/4  mx-auto relative top-60 md:top-110">
            <div className="">
                <h2 className="text-center outfit text-3xl md:text-5xl mt-10">
                    Our Creative Shop
                </h2>
                <p className="text-center montserrat md:text-lg my-5">
                    Discover unique merchandise, artwork, stickers, and digital products 
                    created by our talented community of designers and artists.
                </p>
            </div>
            <div className="flex flex-wrap gap-5 justify-center mt-25">
                {l.map(()=><Card/>)}
            </div>
            <div className="w-fit mx-auto my-15">
                <button type="button" className="border p-2.5 rounded-xl outfit">
                    View All Products
                </button>
            </div>
        </div>
    )
}

export default Shop
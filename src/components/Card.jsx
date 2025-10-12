import { ShoppingCart } from "lucide-react"

function Card(){
    return (
        <div className="relative w-2xs md:w-sm rounded-2xl border border-gray-100 hover:shadow-md">
            <div className="px-1 bg-black absolute top-5 left-5 rounded-2xl">
                <span className="text-white text-sm font-bold">Category</span>
            </div>
            <div className="w-full h-65 bg-gray-300 rounded-t-2xl">
                <img src="" alt="" />
            </div>
            <div className="mt-5 mx-auto w-[94%]">
                <span className="outfit mt-2" style={{'--fw':'500'}}>Creative Sticker Pack</span>
                <p className="montserrat pt-1"  style={{'--fw':'400'}}>A collection of 20 unique creative stickers</p>
                <div className="flex justify-between items-center mt-5 mb-2">
                    <span className="text-lg outfit" style={{'--fw':'600'}}>
                        $12.99
                    </span>
                    <button type="button" className="bg-black text-white p-1 w-30 flex justify-around items-center rounded-xl">
                        <ShoppingCart size={15}/>
                        Add to Cart
                    </button>
                </div>
            </div>
            
        </div>
    )
}

export default Card
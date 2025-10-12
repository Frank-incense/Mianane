import Hero from "../components/Hero"
import Shop from "../components/Shop"

function Home(){
    return(
        <>
            <Hero/>
            <Shop/>
            <div className="bg-black relative top-100 p-10 text-white w-full">
                <h2 className="text-center text-3xl montserrat pt-10 pb-2" style={{'--fw':'600'}}>Lets create something amazing</h2>
                <p className="text-center text-lg montserrat mb-5">
                    Join our community of creators and let's build something extaordinary together.
                </p>
                <div className="w-fit mx-auto ">
                    <button type="button" className="bg-white text-lg  text-black rounded-2xl px-4 p-2">
                        Get Started Today
                    </button>
                </div>
            </div>
        </>
    )
}

export default Home
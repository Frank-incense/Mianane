
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom"


function Navbar(){
    const [isOpen, setIsOpen] = useState(false)

    function handleClick(){
        setIsOpen(!isOpen)
    }
    return(
        <nav className="w-full montserrat bg-black text-white py-5">
            <div className="flex justify-between items- w-[90%] mx-auto">
                <Link to="/">
                    <img src="" alt="" />
                    <span className="text-2xl font-bold whitespace-pre">
                        mia nane.
                    </span>
                </Link>
                <button 
                className="w-fit h-fit space-y-1 rounded-md  md:hidden relative"
                onClick={handleClick}>
                    {
                    isOpen?
                    <X className="size-7 mx-auto"/>
                    :
                    <Menu className="size-7 mx-auto"/>     
                }
                </button>
                <div className="space-x-5 montserrat hidden md:flex items-center" style={{'--fw':'200'}}>
                    <Link to="/"><span className="text-lg hover:font-normal">Home</span></Link>
                    <Link to="/our-services"><span className="text-lg hover:font-normal">Our Services</span></Link>
                    <Link to="/our-story"><span className="text-lg hover:font-normal">Our Story</span></Link>
                    <Link to="/"><span className="text-lg hover:font-normal">Contact Us</span></Link>
                </div>
                
            </div>
            {
                isOpen &&
                <div className="flex flex-col w-[90%] mx-auto montserrat space-y-4 mt-5 transition-discrete duration-1000" style={{'--fw':'200'}}>
                    <Link to="/"><span className="text-lg w-full hover:font-normal">Home</span></Link>
                    <Link to="/our-services"><span className="text-lg w-full hover:font-normal">Our Services</span></Link>
                    <Link to="/our-story"><span className="text-lg w-full hover:font-normal">Our Story</span></Link>
                    <Link to="/"><span className="text-lg w-full hover:font-normal">Contact Us</span></Link>
                </div>
            }
        </nav>
    )
}

export default Navbar
import { ArrowBigDownIcon, ArrowDownIcon, Link2 } from "lucide-react";
import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

function Hero(){
    const [currentIndex, setCurrentIndex] = useState(0);

    const list = [
    {
        message: 'Welcome to Mia nane.',
        language: 'English'
    },
    {
        message: 'مرحبًا بكم في Mia nane.',
        language: 'Arabic'
    },
    {
        message: '欢迎来到 Mia nane.',
        language: 'Chinese'
    },
    {
        message: 'Bienvenue à Mia nane.',
        language: 'French'
    },
    {
        message: 'Karibu Mia nane.',
        language: 'Kiswahili'
    },
    {
        message: 'Bienvenido a Mia nane.',
        language: 'Spanish'
    }
    ]

    useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % list.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [list]);

    return(
        <div className="w-[78vw] h-[60vh] mx-auto text-center relative top-25 md:top-85">
            <div className="">
                <div className="">
                    <h1 className="montserrat text-4xl md:text-6xl transition duration-500 animate-[wiggle_1s_ease-in-out_infinite]" style={{'--fw':'700'}}>{list[currentIndex]?.message}</h1>
                    <span className="montserrat text-sm transition duration-500 animate-[wiggle_1s_ease-in-out_infinite]" style={{'--fw':'200'}}>{list[currentIndex]?.language}</span>
                </div>
            </div>
            <p className="montserrat text-lg md:text-2xl mt-5">A community network of professionals building creative excellence together</p>
            <div className="md:w-3/4 space-y-5 w-full my-10 mx-auto">
                <button className="border-3 border-black font-bold p-2 px-4 mx-2.5 w-45 bg-black text-white rounded-xl">
                    Start your Project
                </button>
                <button className="border-3 font-bold p-2 px-4 mx-2.5 w-45 rounded-xl">
                    View our work
                </button>
            </div>
            <div className="relative md:top-45 top-40">
                <div className="animate-bounce">
                    
                    <a href="#shop">
                    <span className="border rounded-full p-3">Explore Our Shop</span>
                    <ArrowDownIcon className="mx-auto mt-3"/>
                    </a>
                </div>
            </div>
        </div>
    )
}

export default Hero
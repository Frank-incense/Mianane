import { useEffect, useState } from "react"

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
        message: 'Добро пожаловать в Mia nane.',
        language: 'Russian'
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
        <div className="w-[70vw] h-[90vh] mx-auto text-center relative top-25 md:top-105">
            <div className="">
                <div className="">
                    <h1 className="montserrat text-4xl md:text-6xl transition duration-500 animate-[wiggle_1s_ease-in-out_infinite]" style={{'--fw':'700'}}>{list[currentIndex]?.message}</h1>
                    <span className="montserrat text-sm transition duration-500 animate-[wiggle_1s_ease-in-out_infinite]" style={{'--fw':'200'}}>{list[currentIndex]?.language}</span>
                </div>
            </div>
            <p className="montserrat text-lg md:text-2xl ">A community network of professionals building creative excellence together</p>
            <div className="md:w-1/2 space-y-5 border w-full my-10 mx-auto">
                <button className="border-3 font-bold p-2 px-4 mx-2.5 w-45 rounded-xl">
                    Start your Project
                </button>
                <button className="border-3 font-bold p-2 px-4 mx-2.5 w-45 rounded-xl">
                    View our work
                </button>
            </div>
        </div>
    )
}

export default Hero
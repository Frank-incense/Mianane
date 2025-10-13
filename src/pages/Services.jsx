import { ArrowRight, Camera, ChevronDown, Code, Megaphone, Palette } from "lucide-react"

function Services(){
    return(
        <main className="w-full md:w-[75vw] mx-auto">
            <h2 className="text-5xl text-center outfit mt-20 m-10" style={{'--fw':'600'}}>Our Services</h2>
            <p className="text-lg montserrat text-center md:w-[65vh] md:mx-auto mx-5">
                We offer comprehensive creative services to help your brand 
                stand out in today's competitive market. From concept to 
                execution, we're here to bring your vision to life.
            </p>
            <div className="flex flex-wrap justify-center gap-10 my-30  mx-5">
                <div className="border w-xl text-lg p-5 border-gray-200 rounded-2xl hover:shadow-md">
                    <Palette className="size-16"/>
                    <h3 className="font-bold text-2xl mt-4 py-4">
                        Brand Identity Design
                    </h3>
                    <p className="pb-5">
                        Complete brand identity packages including logos, color palletes, 
                        typography and brand guidelines.
                    </p>
                    <p className="font-bold">
                        What's Inluded:
                    </p>
                    <ul className="list-disc pl-6 mb-5">
                        <li className="">Logo design</li>
                        <li className="">Brand Guidelines</li>
                        <li className="">Color Palette</li>
                        <li className="">Typography Selection</li>
                    </ul>
                    <div className="flex justify-between items-center">
                        <h3 className="outfit font-bold" style={{'--fw': '600'}}>Starting at $2500</h3>
                        <div className="flex space-x-3">
                            <button type="button" className="border font-bold border-gray-400 p-1 px-3 rounded-xl">
                                Learn More
                            </button>
                            <button className="font-bold bg-black text-white p-1 px-3 rounded-xl">
                                Get quote
                            </button>
                        </div>
                    </div>
                </div>
                <div className="border w-xl text-lg p-5 border-gray-200 rounded-2xl hover:shadow-md">
                    <Code className="size-16"/>
                    <h3 className="font-bold text-2xl mt-4 py-4">
                        Web Design & Development
                    </h3>
                    <p className="pb-5 font-light">
                        Custom websites and web applications built with modern technologies 
                        and resposive design.
                    </p>
                    <p className="font-bold">
                        What's Inluded:
                    </p>
                    <ul className="list-disc pl-6 mb-5">
                        <li className="">Responsisve Design</li>
                        <li className="">E-commerce Solutions</li>
                        <li className="">CMS Integration</li>
                        <li className="">Performance Optimisations</li>
                    </ul>
                    <div className="flex justify-between items-center">
                        <h3 className="outfit font-bold" style={{'--fw': '600'}}>Starting at $5000</h3>
                        <div className="flex space-x-3">
                            <button type="button" className="border font-bold border-gray-400 p-1 px-3 rounded-xl">
                                Learn More
                            </button>
                            <button className="font-bold bg-black text-white p-1 px-3 rounded-xl">
                                Get quote
                            </button>
                        </div>
                    </div>
                </div>
                <div className="border w-xl text-lg p-5 border-gray-200 rounded-2xl hover:shadow-md">
                    <Camera className="size-16"/>
                    <h3 className="font-bold text-2xl mt-4 py-4">
                        Visual Content Creation
                    </h3>
                    <p className="pb-5">
                        Professional photography, videography and digital content for your marketing needs.
                    </p>
                    <p className="font-bold">
                        What's Inluded:
                    </p>
                    <ul className="list-disc pl-6 mb-5">
                        <li className="">Product Photography</li>
                        <li className="">Video Production</li>
                        <li className="">Social Media Content</li>
                        <li className="">Digital Illustrations</li>
                    </ul>
                    <div className="flex justify-between items-center">
                        <h3 className="outfit font-bold" style={{'--fw': '600'}}>Starting at $1200</h3>
                        <div className="flex space-x-3">
                            <button type="button" className="border font-bold border-gray-400 p-1 px-3 rounded-xl">
                                Learn More
                            </button>
                            <button className="font-bold bg-black text-white p-1 px-3 rounded-xl">
                                Get quote
                            </button>
                        </div>
                    </div>
                </div>
                <div className="border w-xl text-lg p-5 border-gray-200 rounded-2xl hover:shadow-md">
                    <Megaphone className="size-16"/>
                    <h3 className="font-bold text-2xl mt-4 py-4">
                        Marketing Campaigns
                    </h3>
                    <p className="pb-5">
                        Strategic marketing campaigns that capture attention and drive engagement.
                    </p>
                    <p className="font-bold">
                        What's Inluded:
                    </p>
                    <ul className="list-disc pl-6 mb-5">
                        <li className="">Logo design</li>
                        <li className="">Brand Guidelines</li>
                        <li className="">Color Palette</li>
                        <li className="">Typography Selection</li>
                    </ul>
                    <div className="flex justify-between items-center">
                        <h3 className="outfit font-bold" style={{'--fw': '600'}}>Starting at $2500</h3>
                        <div className="flex space-x-3">
                            <button type="button" className="border font-bold border-gray-400 p-1 px-3 rounded-xl">
                                Learn More
                            </button>
                            <button className="font-bold bg-black text-white p-1 px-3 rounded-xl">
                                Get quote
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="montserrat mt-75 md:w-[80vw] px-5 bg-gray-100">
                <h2 className="font-bold text-3xl text-center pt-25 pb-5">Frequently Asked Questions</h2>
                <p className="text-center text-lg ">
                    Got questions? We've got answers. Here are the most common questions we receive.
                </p>
                <div className="my-10 pb-20">
                    <div className="w-full space-y-5 p-3">
                        <div className="flex justify-between mx-auto text-lg py-2 px-5 bg-white w-3/4 md:w-1/2 items-center">
                            <p className="w-[90%] hover:underline">What's Includes in your brand packages?</p>
                            <ChevronDown className="size-5 opacity-50"/>
                        </div>
                        <div className="flex justify-between mx-auto text-lg py-2 px-5 bg-white w-3/4 md:w-1/2 items-center">
                            <p className="w-[90%] hover:underline">How long does a typical project take?</p>
                            <ChevronDown className="size-5 opacity-50"/>
                        </div>
                        <div className="flex justify-between mx-auto text-lg py-2 px-5 bg-white w-3/4 md:w-1/2 items-center">
                            <p className="w-[90%] hover:underline">Do you offer revisions?</p>
                            <ChevronDown className="size-5 opacity-50"/>
                        </div>
                        <div className="flex justify-between mx-auto text-lg py-2 px-5 bg-white w-3/4 md:w-1/2 items-center">
                            <p className="w-[90%] hover:underline">Can you work with our existing brand?</p>
                            <ChevronDown className="size-5 opacity-50"/>
                        </div>
                        <div className="flex justify-between mx-auto text-lg py-2 px-5 bg-white w-3/4 md:w-1/2 items-center">
                            <p className="w-[90%] hover:underline">What's your payment structure?</p>
                            <ChevronDown className="size-5 opacity-50"/>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-40 mb-20">
                <div className="my-10">
                    <h2 className="font-bold text-3xl text-center">
                        Trusted by Amazing Clients
                    </h2>
                    <p className="text-center my-3 opacity-65">
                        We're proud to work with forward thinking companies that value great design and creative excelence.
                    </p>
                </div>
                <div className="">
                    <div className=""></div>
                    <button className="bg-black font-bold text-white flex justify-between p-2 px-3 w-48 rounded-xl mx-auto">
                        Start Your Project
                        <ArrowRight/>
                    </button>
                </div>
            </div>
        </main>
    )
}

export default Services
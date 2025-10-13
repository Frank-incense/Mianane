import { Award, Heart, Mail, Map, Phone, Target, Users } from "lucide-react"

function Story(){
    return(
        <main className=" mx-auto mt-20">
            <div className="w-[90%] mx-auto flex flex-wrap justify-center gap-10 mb-30">
                <div className="w-xl text-lg space-y-2">
                    <h2 className="text-4xl montserrat" style={{'--fw':'600'}}>
                        Our Story
                    </h2>
                    <p className="mt-5 opacity-65">
                        Founded in 2018, mia nane as a small collective  of passionate designers 
                        who believed in the power of creative collaboration. What started as a 
                        shared studio space has evolved into a thriving community network of professionals.
                    </p>
                    <p className="opacity-65">
                        We invest in people, build communities, and represent the collective strength 
                        and diversity of numerous creatives coming together. Our name "mia nane" reflects 
                        our philosophy - it means "all together" in Swahili, Embodying our belief that the 
                        best work comes from diverse minds working in harmony.
                    </p>
                    <p className="opacity-65">
                        Today, we're proud to be a home of artists, designers, developers and creative 
                        strategies who share our vision of making the world more beautiful, one project at 
                        a time. 
                    </p>
                </div>
                <div className="w-xl bg-gray-100 rounded-xl">
                    <img src="" alt="" className="w-full" />
                </div>
            </div>
            <div className="w-full bg-gray-100 my-20 pb-20 text-lg">
                <h2 className="text-3xl outfit text-center pt-20" style={{'--fw':'600'}}>
                    Our Mission
                </h2>
                <p className="text-center py-5 p-5 md:w-3xl mx-auto opacity-65">
                    To create a world where creativity knows no boundaries, where diverse voices are amplified 
                    and where beautiful design serves as a briged between cultures and communities.
                </p>
                <p className="text-center pb-5 p-5 md:w-3xl mx-auto opacity-65">
                    We believe that great design has the power to change perspectives, build connections, and 
                    make the world a more inclusive and beautiful place for everyone.
                </p>
            </div>
            <div className="w-[90%] mx-auto">
                <div className="text-lg">
                    <h2 className="outfit text-3xl text-center" style={{'--fw':'600'}}>
                        Why Choose Us
                    </h2>
                    <p className="opacity-65 text-center montserrat md:w-3xl mx-auto my-5">
                        We're not just another design studio. We're your creative partners, commited to bringing 
                        your vision to life with passion, expertise and unwavering dedication.
                    </p>
                </div>
                <div className="pt-10 my-10 flex flex-wrap justify-center gap-10">
                    <div className="w-xl p-5 border border-gray-200 rounded-2xl ">
                        <Users className="size-14"/>
                        <h3 className="font-bold mt-8 mb-5">
                            Collaborative Approach
                        </h3>
                        <p className="opacity-65">
                            We work closely  with your throughout the entire process, ensuring your vision comes to 
                            life exactly as you imagined.
                        </p>
                    </div>
                    <div className="w-xl p-5 border border-gray-200 rounded-2xl ">
                        <Award className="size-14"/>
                        <h3 className="font-bold mt-8 mb-5">
                            Award-Winning Team
                        </h3>
                        <p className="opacity-65">
                            Our team has receiveed multiple industry awards for design excellence and creative innovation.
                        </p>
                    </div>
                    <div className="w-xl p-5 border border-gray-200 rounded-2xl ">
                        <Target className="size-14"/>
                        <h3 className="font-bold mt-8 mb-5">
                            Results Driven
                        </h3>
                        <p className="opacity-65">
                            We don't just create beautiful designs - we create solutions that drive real cusiness results 
                            for our clients.
                        </p>
                    </div>
                    <div className="w-xl p-5 border border-gray-200 rounded-2xl ">
                        <Heart className="size-14"/>
                        <h3 className="font-bold mt-8 mb-5">
                            Passionate Craftspeople
                        </h3>
                        <p className="opacity-65">
                            Every project is a labor of love. We pour our passion and expertise into every detail of your brand.
                        </p>
                    </div>
                </div>
            </div>
            <div className="bg-gray-100 pt-20">
                <div className="p-5">
                    <h2 className="text-3xl text-center outfit" style={{'--fw':'600'}}>
                        Let's Create Something Amazing Together
                    </h2>
                    <p className="md:w-2xl text-center opacity-65 mx-auto text-lg py-3">
                        Ready to start your project? We'd love to hear from you. Get in touch and let's discuss how we can bring your creative vision to life.
                    </p>
                </div>
                <div className="flex flex-wrap justify-center text-lg gap-10 pb-15">
                    <div className="w-full md:w-xl p-5 bg-white md:shadow-md md:rounded-2xl">
                        <h3 className="text-2xl outfit" style={{'--fw':'600'}}>Send us a message</h3>
                        <form action="" className="mt-5 montserrat opacity-65">
                            <div className="md:flex justify-center gap-2 ">
                                <div className="flex flex-wrap gap-1">
                                    <label htmlFor="firstName">First Name</label>
                                    <input
                                    name="firstName" 
                                    type="text" 
                                    className="bg-gray-100 p-1.5 px-2 focus:outline-0 w-full rounded-xl text-lg" 
                                    id="firstName"
                                    placeholder="Your first name" />
                                </div>
                                <div className="flex flex-wrap gap-1 mt-5 md:mt-0">
                                    <label htmlFor="lastName">Last Name</label>
                                    <input
                                    name="lastName" 
                                    type="text" 
                                    className="bg-gray-100 p-1.5 px-2 focus:outline-0 w-full rounded-xl text-lg" 
                                    id="lastName"
                                    placeholder="Your last name" />
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-1 pt-5">
                                <label htmlFor="email">Email</label>
                                <input
                                name="email" 
                                type="email" 
                                className="bg-gray-100 p-1.5 px-2 focus:outline-0 w-full rounded-xl text-lg" 
                                id="email"
                                placeholder="your.email@example.com" />
                            </div>
                            <div className="flex flex-wrap gap-1 pt-5">
                                <label htmlFor="project">Project Type</label>
                                <input
                                name="project" 
                                type="text" 
                                className="bg-gray-100 p-1.5 px-2 focus:outline-0 w-full rounded-xl text-lg" 
                                id="project"
                                placeholder="e.g. Brand Identity, Web Design, e.t.c. " />
                            </div>
                            <div className="flex flex-wrap gap-1 pt-5">
                                <label htmlFor="message">Message</label>
                                <textarea 
                                name="message" 
                                id="message" 
                                placeholder="Tell us about your project and how we can help..."
                                className="bg-gray-100 p-1.5 px-2 focus:outline-0 w-full rounded-xl text-lg">

                                </textarea>
                            </div>
                        </form>
                    </div>
                    <div className="w-xl ">
                        <h3 className="font-bold text-2xl outfit" style={{'--fw':'600'}}>
                            Get in touch
                        </h3>
                        <p className="my-6 opacity-65">
                            We're here to help and answer any question you might have. we look forward to hearing from you.
                        </p>

                        <div className="flex gap-4 mt-5 items-center">
                            <div className="p-2 bg-gray-300 rounded-2xl">
                                <Mail className="size-8"/>
                            </div>
                            <div className="text-xs">
                                <span className="font-bold">
                                    Email
                                </span>
                                <p className="opacity-65">
                                    hello@mianane.studio
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 mt-5 items-center">
                            <div className="p-2 bg-gray-300 rounded-2xl">
                                <Phone className="size-8"/>
                            </div>
                            <div className="text-xs">
                                <span className="font-bold">
                                    Phone
                                </span>
                                <p className="opacity-65">
                                    +254 (745) 411 366
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 mt-5 items-center">
                            <div className="p-2 bg-gray-300 rounded-2xl">
                                <Map className="size-8"/>
                            </div>
                            <div className="text-xs">
                                <span className="font-bold">
                                    Address
                                </span>
                                <p className="opacity-65">
                                    123 Creative Street
                                </p>
                                <p className="opacity-65">
                                    Design District, CA 90210
                                </p>
                            </div>
                        </div>
                        
                        <div className="my-5">
                            <h3 className="outfit text-md pb-2">
                                Office Hours
                            </h3>
                            <div className="space-y-1">
                                <div className="flex justify-between text-sm opacity-65">
                                    <span>Monday - Friday</span>
                                    <p className="">9:00 AM - 6:00 PM</p>
                                </div>
                                <div className="flex justify-between text-sm opacity-65">
                                    <span>Saturday</span>
                                    <p className="">10:00 AM - 4:00 PM</p>
                                </div>
                                <div className="flex justify-between text-sm opacity-65">
                                    <span>Sunday</span>
                                    <p className="">Closed</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
        </main>
    )
}

export default Story
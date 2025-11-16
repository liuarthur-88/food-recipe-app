import { cn } from "@/lib/utils"
import HeroImages from "@/assets/images/hero.jpg"

export const HeroSections = () => {
    return(
        <div className="container mx-auto px-4 py-4">
            <div className="px-4 py-20 flex flex-col items-center text-center">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-primary mb-6">
                    Healthy meals, zero fuss
                </h1>
                <p className="text-lg sm:text-xl text-gray-600 mb-10 max-2-2 leading-relaxed">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod. Voluptatum, officiis. Consequuntur, dolores.
                </p>
                <button className={cn("bg-primary text-light-neutral-0 px-10 py-5 rounded-2xl",
                    "text-lg sm:text-xl font-semibold hover:bg-secondary transition-all duration-300",
                    "transform hover:scale-105 shadow-xl hover:shadow-2xl"
                )}>
                    Get Started
                </button>

                <div className="mt-16 w-full">
                    <img src={HeroImages} alt="hero" className={cn("required: w-full h-auto",
                        "rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-300 border-white border-8"
                    )} />
                </div>
            </div>
        </div>
    )
}
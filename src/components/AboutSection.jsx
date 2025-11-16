import { cn } from "@/lib/utils";
import Image from "@/assets/images/hero-image.jpg"

export const AboutSection = () => {
    return (
        <div className="py-20 bg-light-neutral-100 from-teal-50 to-orange-50">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="">
                        <div className="text-4xl lg:text-6xl font-bold text-primary mb-8">
                            Built for food lovers
                        </div>
                        <p className="space-y-6 text-lg lg:text-xl text-secondary leading-relaxed">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod. Voluptatum, officiis. Consequuntur, dolores.
                            <span className="text-primary font-bold"> 30 minutes </span>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod. Voluptatum, officiis. Consequuntur, dolores.
                            <p>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod. Voluptatum, officiis. Consequuntur, dolores.
                            </p>
                        </p>
                    </div>
                    <div className="relative">
                        <img src={Image} alt="image" className={cn("relative w-full h-auto rounded-3xl shadow-2xl",
                            "transform hover:scale-105 transition-all duration-500"
                        )} />
                    </div>
                </div>
            </div>
        </div>
    )
}
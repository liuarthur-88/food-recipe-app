import Logo from "@/assets/react.svg";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { cn } from "@/lib/utils";``

export const Footer = () => {
    return (
        <div className="py-6 bg-light-neutral-100">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-8 items-center">
                    <div className="flex items-center space-x-3 text-center md:text-left">
                        <img src={Logo} alt="logo" className="w-auto h-auto" />
                        <span className="text-xl font-bold">Food Recipe App</span>
                    </div>
                    <div className="flex items-center justify-center space-x-1">
                        <span className="text-gray-400">Make </span>
                        <span className="text-red-500">❤️ </span>
                        <span className="text-gray-400">& </span>
                        <span className="text-orange-500">🥕</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-end space-x-4">
                        <a href="#" className={cn("w-12 h-12 bg-primary rounded-full flex items-center justify-center",
                            "hover:bg-primary-20 transition-all duration-300 hover:scale-10"
                        )}>
                            <Instagram className="w-5 h-5 text-white text-center" />
                        </a>
                        <a href="#" className={cn("w-12 h-12 bg-primary rounded-full flex items-center justify-center",
                            "hover:bg-primary-20 transition-all duration-300 hover:scale-10"
                        )}>
                            <Twitter className="w-5 h-5 text-white text-center" />
                        </a>
                        <a href="#" className={cn("w-12 h-12 bg-primary rounded-full flex items-center justify-center",
                            "hover:bg-primary-20 transition-all duration-300 hover:scale-10"
                        )}>
                            <Facebook className="w-5 h-5 text-white text-center" />
                        </a>
                        <a href="#" className={cn("w-12 h-12 bg-primary rounded-full flex items-center justify-center",
                            "hover:bg-primary-20 transition-all duration-300 hover:scale-10"
                        )}>
                            <Youtube className="w-5 h-5 text-white text-center" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}
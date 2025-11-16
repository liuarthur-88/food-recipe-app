import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import Logo from "@/assets/react.svg";
import { Menu } from "lucide-react";

export const Header= () => {
    return(
        <div className="bg-light-neutral-100 backdrop-blur-md shadow-md sticky top-0 z-50 border-b border-light-neutral-200">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                {/* logo */}
                <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-all duration-300">
                    <img src={Logo} alt="logo" className="w-10 h-auto" />
                    <span className="text-xl font-bold">Food Recipe App</span>
                </Link>

                {/* navigation */}
                <nav className="hidden md:flex items-center space-x-6">
                    <Link to="/" className="relative text-grey-600 font-medium px-3 py-2 transition-all duration-300 hover:text-primary group">
                    Home
                    <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    
                    <Link to="/about" className="relative text-grey-600 font-medium px-3 py-2 transition-all duration-300 hover:text-primary group">
                    About
                    <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    
                    <Link to="/recipes" className="relative text-grey-600 font-medium px-3 py-2 transition-all duration-300 hover:text-primary group">
                    Recipes
                    <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                </nav>

                <Link to="/recipes" className={cn("hidden md:block bg-primary text-light-neutral-0 py-3 px-6 rounded-xl",
                    "hover:bg-secondary transition-all duration-300 font-semibold shadowm-lg",
                    "hover:shadow-xl transform hover:scale-105"
                )}>
                    Browse Recipes
                    <button className="md:hidden p-2 text-gray-600 hover:text-grey-800 transition-all" aria-label="Toggle Menu">
                        <Menu className="h-6 w-6"/>
                    </button>
                </Link>                
            </div>
            
            {/* mobile */}
            <div className="md:hidden bg-light-neutral-0 border-t border-light-neutral-200 shadow-sm">
                <nav className="flex flex-col space-y-2 px-4 py-4">
                    <Link to="/" className={cn("text-gray-700 hover:text-primary transition-all",
                        "text-left font-medium border-b border-transparent hover:border-primary pb-1"
                    )}>
                    Home
                    </Link>
                    
                    <Link to="/about" className={cn("text-gray-700 hover:text-primary transition-all",
                        "text-left font-medium border-b border-transparent hover:border-primary pb-1"
                    )}>
                    About
                    </Link>
                    
                    <Link to="/recipes" className={cn("text-gray-700 hover:text-primary transition-all",
                        "text-left font-medium border-b border-transparent hover:border-primary pb-1"
                    )}>
                    Recipes
                    </Link>

                <Link to="/recipes" className={cn("bg-primary text-light-neutral-0 py-3 px-6 rounded-xl",
                    "mt-2 hover:bg-secondary transition-all duration-300 font-semibold shadowm-lg text-center",
                )}>
                    Browse Recipes
                </Link>    
                </nav>
                
            </div>
        </div>
    )
}
import { CirclePlus } from "lucide-react";
import Link from 'next/link';

interface HeaderProps{
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}


export default function Header({setIsOpen}: HeaderProps) {


    return(
        <header className="sticky top-0 z-50 w-full bg-primary dark:bg-blue-700 text-white">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <Link href="/" className="text-xl font-bold">
                    TCC Carlos
                </Link>
                <nav className="flex items-center gap-6">
                    <button className="cursor-pointer" onClick={() => setIsOpen(prev => !prev)}>
                        <CirclePlus className="hover:text-green-500 h-6 w-6"/>
                    </button>
                </nav>
            </div>
        </header>
    )
}
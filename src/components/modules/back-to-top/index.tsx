import { useEffect, useState } from "react";
import Image from "../../atoms/image";

const BackToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    if (!isVisible) return null;

    return (
        <button
            onClick={scrollToTop}
            className="border-gray fixed bottom-[8rem] right-[5rem] flex h-[4.8rem] w-[4.8rem] items-center justify-center rounded-full border p-0 shadow-lg outline-none transition-all duration-300 ease-in-out md:bottom-[14rem] md:right-[2rem]"
            aria-label="Back to top"
        >
            <Image className="" width={15} height={8} src="/icons/back.svg" alt="Back to top" />
        </button>
    );
};

export default BackToTop;

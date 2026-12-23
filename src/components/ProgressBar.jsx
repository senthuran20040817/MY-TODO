import { useEffect, useState } from "react";

function useScreenWidth() {
    const [width, setWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => setWidth(window.innerWidth);

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, [])

    return width;
}

function ProgressBar({ percentage }) {
    const width = useScreenWidth();

    return (
        <div className="w-full my-5">
            <div className="flex gap-1 w-full">
                {Array.from({ length:  width/18 },(_,i) => (
                    <div key={i} className={`size-3.5 ${i<percentage/100*(width/18) ? "bg-green-800" : "bg-gray-400"}`}></div>
                ))}
            </div>            
        </div>
    )
}

export default ProgressBar;
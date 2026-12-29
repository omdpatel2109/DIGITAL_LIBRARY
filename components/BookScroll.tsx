// "use client";
// import { useRef, useState } from "react"; // useRef - Gets access to the HTML scrollable element
// import { ArrowLeft, ArrowRight } from "lucide-react";
// interface BookCarouselProps {
//     children: React.ReactNode;
// }

// export default function BookScroll({ children }: BookCarouselProps) {
//     const scrollRef = useRef<HTMLDivElement>(null); //point to html div element
//     const [canScrollLeft, setCanScrollLeft] = useState(false);
//     const [canScrollRight, setCanScrollRight] = useState(true);

//     const handleScroll = () => {
//         const element = scrollRef.current;
//         if (!element) return;
//         setCanScrollLeft(element.scrollLeft > 0);
//         setCanScrollRight(element.scrollLeft + element.clientWidth < element.scrollWidth - 1);
//     // scrollLeft -	How far the container has scrolled horizontally.
//     // clientWidth -	Width of the visible container.
//     // scrollWidth -	Total width of all content, including hidden content.
//     };

//     const scrollBooks = (direction: "left" | "right") => {
//         const element = scrollRef.current;
//         if (!element) return;
//         element.scrollBy({
//             left: direction === "left"
//                 ? -element.clientWidth
//                 : element.clientWidth,
//             behavior: "smooth",
//         });
//     };

//     return (
//         <div className="flex items-center gap-3">
//             <button type="button" onClick={() => scrollBooks("left")} disabled={!canScrollLeft}
//                 aria-label="Scroll left"
//                 className="shrink-0 rounded-full border border-olive-300 p-2 text-primary transition hover:bg-olive-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800">
//                 <ArrowLeft size={18} />
//             </button>

//             <div ref={scrollRef} onScroll={handleScroll}
//                 className="flex min-w-0 flex-1 gap-4 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//                 {children}
//             </div>

//             <button type="button" onClick={() => scrollBooks("right")}
//                 disabled={!canScrollRight} aria-label="Scroll right"
//                 className="shrink-0 rounded-full border border-olive-300 p-2 text-primary transition hover:bg-olive-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800">
//                 <ArrowRight size={18} />
//             </button>
//         </div>
//     );
// }
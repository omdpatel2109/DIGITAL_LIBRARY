//generate the correct book cover image URL using the Open Library Cover API
export function getBookCoverUrl(coverId?: number, size: "S" | "M" | "L" = "M"): string {
    if(!coverId){
        return "/images/book-placeholder.png";
    }
    return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}
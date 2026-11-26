import { fetchBestSellerBooks } from "@/actions/best-seller-actions"
import Homepage from "@/components/Homepage";

type Book = {
  id: string,
  title: string,
  author:string,
  cover: any
}

export default async function Home() {
  const bestSellerBooks = await fetchBestSellerBooks();
  const filteredBooks = (bestSellerBooks as Book[])
  .filter((book: Book) => book.cover?.medium);

  const books = filteredBooks.map(mapBookToCard);

  return (
    <div className="min-h-screen flex flex-col gap-10 items-center">
      <section className="max-w-7xl mx-auto  flex items-center justify-center gap-2 pt-2">
        <img src="/left_book.jpg" className="hidden md:block w-[240px] h-[180px] rounded"></img>

        <div className="relative">
          <img src="/various_books.jpg" className="w-[640px] h-[140px] md:h-[180px] rounded"></img>
          <h1 className="absolute z-10 top-3 md:top-5 left-1 md:left-5 text-[16px] font-extrabold text-center md:text-[24px] md:font-semibold text-white filter drop-shadow-[0_0_10px_rgba(138,43,226,1)] cursor-default">
            Search books online - Find your next favourite book</h1>
        </div>

        <img src="/right_book.jpg" className="hidden md:block w-[240px] h-[180px] rounded"></img>
      </section>

      <h2 className="text-[23px] md:text-3xl text-cyan-700 underline cursor-default">Popular and Bestselling Books</h2>

      <Homepage books={books}/>
    </div>
  );
}

function mapBookToCard(book: any) {
  return {
    id: book.key ?? "",
    title: book.title,
    author: book.authors?.[0]?.name ?? "Unknown",
    cover: book.cover?.medium
  };
}

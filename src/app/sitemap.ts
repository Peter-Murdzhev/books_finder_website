
import type { MetadataRoute } from "next";

export const revalidate = 604800; // Regenerate every 7 days

const SITE_URL = "https://books-hunter-web.vercel.app";

const bookISBNs = [
        // Fantasy and young adult
        "9780140328721", // Fantastic Mr Fox
        "9780747532699", // Harry Potter and the Philosopher's Stone
        "9780747538486", // Harry Potter and the Chamber of Secrets
        "9780747542155", // Harry Potter and the Prisoner of Azkaban
        "9780747546245", // Harry Potter and the Goblet of Fire
        "9780747551003", // Harry Potter and the Order of the Phoenix
        "9780747581086", // Harry Potter and the Half-Blood Prince
        "9780545010221", // Harry Potter and the Deathly Hallows
        "9780439023481", // The Hunger Games
        "9780439023511", // Catching Fire
        "9780439023528", // Mockingjay
        "9780553573404", // A Game of Thrones
        "9780553579901", // A Clash of Kings
        "9780553573428", // A Storm of Swords
        "9780553582024", // A Feast for Crows
        "9780553588484", // A Dance with Dragons
        "9780316015844", // Twilight
        "9780316160193", // New Moon
        "9780316160209", // Eclipse
        "9780316067928", // Breaking Dawn

        // Classics
        "9780061120084", // To Kill a Mockingbird
        "9780743273565", // The Great Gatsby
        "9780451524935", // 1984
        "9780141439518", // Pride and Prejudice
        "9780140449136", // Crime and Punishment
        "9780140449266", // The Brothers Karamazov
        "9780140449273", // Anna Karenina
        "9780140449112", // War and Peace
        "9780140449129", // The Idiot
        "9780140449181", // Les Miserables
        "9780140449334", // Don Quixote
        "9780140449358",
        "9780141439556", // Jane Eyre
        "9780141439600", // Emma
        "9780141439662", // Sense and Sensibility
        "9780141439570", // Frankenstein
        "9780141439471", // Dracula
        "9780141439846", // Alice's Adventures in Wonderland
        "9780141439761", // Great Expectations
        "9780679783268", // Wuthering Heights

        // Contemporary fiction
        "9780307277671", // The Kite Runner
        "9781594631931", // And the Mountains Echoed
        "9780062315007", // The Alchemist
        "9780060850524", // Life of Pi
        "9780307387899", // The Girl with the Dragon Tattoo
        "9780307588371", // Gone Girl
        "9780385537858", // The Goldfinch
        "9780385547345", // Where the Crawdads Sing
        "9780735211292", // Educated
        "9781501173219", // It Ends with Us
        "9780062316097", // The Silent Patient
        "9781250301697", // The Midnight Library
        "9780525559474", // The Seven Husbands of Evelyn Hugo
        "9780735219106", // Anxious People
        "9781984806734", // The Invisible Life of Addie LaRue
        "9780307887443", // The Martian
        "9780399590504", // Becoming
        "9781501139239", // The Woman in Cabin 10

        // Stephen King
        "9781501110368", // It
        "9780307743657", // The Shining
        "9780307743640", // The Stand
        "9780307743664", // Pet Sematary
        "9780307743671", // Misery
        "9780307743688", // Carrie
        "9780307743695", // The Green Mile

        // Other popular books
        "9780593135204", // Atomic Habits
        "9780062457714", // The Subtle Art of Not Giving a F*ck
        "9780062678416", // The Testaments
        "9780062693662", // The Handmaid's Tale
        "9780553418026", // The Martian
        "9780385472579", // Zen and the Art of Motorcycle Maintenance
        "9781524763138",

        // Additional popular editions and classics
        "9780590353427", // Harry Potter and the Sorcerer's Stone
        "9780439064873", // Harry Potter and the Chamber of Secrets
        "9780439136358", // Harry Potter and the Prisoner of Azkaban
        "9780439139601", // Harry Potter and the Goblet of Fire
        "9780439358071", // Harry Potter and the Order of the Phoenix
        "9780439784542", // Harry Potter and the Half-Blood Prince
        "9780064400558", // A Wrinkle in Time
        "9780064404990",
        "9780060935467", // The Grapes of Wrath
        "9780062073488",
        "9780140449174",
        "9780140449105",
        "9780140449341",
        "9780140449143",
        "9780140449150",
        "9780141439587",
        "9780141439549",
        "9780141439594",
        "9780141439631",
        "9780141439693",
        "9780141439723",
        "9780141439747",
        "9780141439792",
        "9780141439822",
        "9780141439884",
        "9780141439907",
        "9780064407663",
        "9780064471046",
        "9780064471053",
        "9780064471060",
    ] as string[];

interface OpenLibraryBook {
  url?: string;
  title?: string;
  key?: string,
}

// interface OpenLibraryEdition {
//   works?: {
//     key: string;
//   }[];
// }

// Fetch the ISBN records in one batch
async function getBooks(): Promise<OpenLibraryBook[]> {
  const bibkeys = bookISBNs
    .map((isbn) => `ISBN:${isbn}`)
    .join(",");

  const response = await fetch(
    `https://openlibrary.org/api/books?bibkeys=${encodeURIComponent(
      bibkeys
    )}&format=json&jscmd=data`,
    {
      next: {
        revalidate: 604800,
        tags: ["bestsellers"],
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch books from Open Library");
  }

  const booksData: Record<string, OpenLibraryBook> =
    await response.json();

  return Object.values(booksData);
}

// Extract Work IDs from the matched edition records
// async function getWorkIds(books: OpenLibraryBook[]): Promise<string[]> {
//   const editionIds = books
//     .map((book) => {
//       if (!book.url) return null;

//       const match = book.url.match(/\/books\/(OL\d+M)/);
//       return match?.[1] ?? null;
//     })
//     .filter((id): id is string => id !== null);

//   const workIds = new Set<string>();

//   // Fetch editions in small batches to avoid excessive requests
//   for (let i = 0; i < editionIds.length; i += 5) {
//     const batch = editionIds.slice(i, i + 5);

//     const results = await Promise.all(
//       batch.map(async (editionId) => {
//         try {
//           const response = await fetch(
//             `https://openlibrary.org/books/${editionId}.json`,
//             {
//               next: {
//                 revalidate: 604800,
//                 tags: ["open-library-editions"],
//               },
//             }
//           );

//           if (!response.ok) return null;

//           const edition: OpenLibraryEdition = await response.json();

//           return edition.works?.[0]?.key ?? null;
//         } catch {
//           return null;
//         }
//       })
//     );

//     results.forEach((workKey) => {
//       const match = workKey?.match(/^\/works\/(OL\d+W)$/);

//       if (match) {
//         workIds.add(match[1]);
//       }
//     });
//   }

//   return Array.from(workIds);
// }

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const books = await getBooks();
//   const workIds = await getWorkIds(books);

  const bookPages: MetadataRoute.Sitemap = books.map((book) => ({
    url: `${SITE_URL}/${book.key}`,
  }));

  return [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...bookPages,
  ];
}

const books = [
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925, rating: 4.4 },
  { title: "1984", author: "George Orwell", year: 1949, rating: 4.8 },
  { title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960, rating: 4.9 },
  { title: "The Catcher in the Rye", author: "J.D. Salinger", year: 1951, rating: 3.8 },
  { title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937, rating: 4.7 }
];
const bookTitles=books.map(book => book.title);
console.log("titles:",bookTitles);
const ratingBooks=books.filter(book => book.rating>=4.5);
console.log("rating:",ratingBooks)
// #1
const numbers = [10, 20, 30, 40, 50];
const numberSum =
  numbers[0] + numbers[1] + numbers[2] + numbers[3] + numbers[4];
const numberAvg = numberSum / numbers.length;
console.log(`number sum is: ${numberSum} \nnumber average is: ${numberAvg}`);

// #2
const laptop = {
  productName: "Asus TUF",
  memory: "16GB",
  isAvailableAt: [
    "A. Tsereteli Avenue N1",
    "K. Gamsakhurdia (Beijing) Avenue N14a",
    '"Tbilisi Central" lll floor',
  ],
};
console.log(
  `${laptop.productName} with ${laptop.memory} memory is available at ${laptop.isAvailableAt[0]}`
);

// #3
const books = [
  {
    title: "book1",
    author: "author1",
    yearPublished: 2011,
  },
  {
    title: "book2",
    author: "author2",
    yearPublished: 2020,
  },
  {
    title: "book3",
    author: "author3",
    yearPublished: 2025,
  },
];
console.log(books);

// A single reader and a small set of symbolic request keys model the ZIP's
// reservation contract. No HTTP requests or database writes occur here.
export const initialStock = { 10: 1, 20: 2, 30: 0 };
export type Book = keyof typeof initialStock;
export type Receipt = { book: Book; key: string; id: number };

export function remaining(receipts: Receipt[], book: Book) {
  return initialStock[book] - receipts.filter(r => r.book === book).length;
}

export function reserve(receipts: Receipt[], book: Book, key: string) {
  const previous = receipts.find(r => r.key === key);
  if (previous && previous.book !== book) {
    return { receipts, code: 409, message: "This key already belongs to book " + previous.book + "." };
  }
  if (previous) return { receipts, code: 200, message: "Replayed receipt #" + previous.id + ". Stock unchanged." };
  if (!remaining(receipts, book)) return { receipts, code: 409, message: "No copies left. The key is still available." };
  const id = receipts.length + 1;
  return { receipts: [...receipts, { book, key, id }], code: 201, message: "Created receipt #" + id + ". One copy reserved." };
}

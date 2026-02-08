import type { Product } from "../types/product";

export const PRODUCTS: Product[] = [
    { id: "apple", name: "Apple", price: 0.6, emoji: "🍎", tag: "Fruit" },
    { id: "banana", name: "Banana", price: 0.35, emoji: "🍌", tag: "Fruit" },
    { id: "orange", name: "Orange", price: 0.55, emoji: "🍊", tag: "Fruit" },
    { id: "strawberry", name: "Strawberries", price: 1.25, emoji: "🍓", tag: "Berries" },
    { id: "grapes", name: "Grapes", price: 1.1, emoji: "🍇", tag: "Fruit" },
    { id: "tomato", name: "Tomatoes", price: 0.9, emoji: "🍅", tag: "Veg" },
    { id: "carrot", name: "Carrots", price: 0.7, emoji: "🥕", tag: "Veg" },
    { id: "broccoli", name: "Broccoli", price: 0.95, emoji: "🥦", tag: "Veg" },
];

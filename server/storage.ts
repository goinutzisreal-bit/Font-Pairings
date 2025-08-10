import { type User, type InsertUser, type FontPairing, type InsertFontPairing } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllFontPairings(): Promise<FontPairing[]>;
  getFontPairing(id: string): Promise<FontPairing | undefined>;
  createFontPairing(pairing: InsertFontPairing): Promise<FontPairing>;
  getRandomFontPairing(): Promise<FontPairing>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private fontPairings: Map<string, FontPairing>;

  constructor() {
    this.users = new Map();
    this.fontPairings = new Map();
    this.initializeFontPairings();
  }

  private initializeFontPairings() {
    const pairings: InsertFontPairing[] = [
      {
        name: "Elegant Design",
        heading: { name: "Playfair Display", family: "Playfair Display", category: "Serif" },
        subheading: { name: "Source Sans Pro", family: "Source Sans Pro", category: "Sans Serif" },
        body: { name: "Open Sans", family: "Open Sans", category: "Sans Serif" },
        description: "Perfect for luxury brands and editorial content with sophisticated appeal."
      },
      {
        name: "Modern Tech",
        heading: { name: "Montserrat", family: "Montserrat", category: "Sans Serif" },
        subheading: { name: "Lora", family: "Lora", category: "Serif" },
        body: { name: "Open Sans", family: "Open Sans", category: "Sans Serif" },
        description: "Clean and minimal approach ideal for technology companies and startups."
      },
      {
        name: "Classic Editorial",
        heading: { name: "Oswald", family: "Oswald", category: "Display" },
        subheading: { name: "Roboto", family: "Roboto", category: "Sans Serif" },
        body: { name: "Source Sans Pro", family: "Source Sans Pro", category: "Sans Serif" },
        description: "Timeless combination for magazines, blogs, and content-heavy websites."
      },
      {
        name: "Friendly Modern",
        heading: { name: "Merriweather", family: "Merriweather", category: "Serif" },
        subheading: { name: "Source Sans Pro", family: "Source Sans Pro", category: "Sans Serif" },
        body: { name: "Open Sans", family: "Open Sans", category: "Sans Serif" },
        description: "Approachable and contemporary style perfect for apps and digital products."
      },
      {
        name: "Traditional Authority",
        heading: { name: "Poppins", family: "Poppins", category: "Sans Serif" },
        subheading: { name: "Open Sans", family: "Open Sans", category: "Sans Serif" },
        body: { name: "Roboto", family: "Roboto", category: "Sans Serif" },
        description: "Professional and trustworthy appearance for corporate and financial sectors."
      },
      {
        name: "Clean Minimal",
        heading: { name: "Inter", family: "Inter", category: "Sans Serif" },
        subheading: { name: "Inter", family: "Inter", category: "Sans Serif" },
        body: { name: "Inter", family: "Inter", category: "Sans Serif" },
        description: "Ultra-clean and readable design perfect for interfaces and documentation."
      }
    ];

    pairings.forEach(pairing => {
      const id = randomUUID();
      const fontPairing: FontPairing = { ...pairing, id };
      this.fontPairings.set(id, fontPairing);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllFontPairings(): Promise<FontPairing[]> {
    return Array.from(this.fontPairings.values());
  }

  async getFontPairing(id: string): Promise<FontPairing | undefined> {
    return this.fontPairings.get(id);
  }

  async createFontPairing(insertPairing: InsertFontPairing): Promise<FontPairing> {
    const id = randomUUID();
    const pairing: FontPairing = { ...insertPairing, id };
    this.fontPairings.set(id, pairing);
    return pairing;
  }

  async getRandomFontPairing(): Promise<FontPairing> {
    const pairings = Array.from(this.fontPairings.values());
    const randomIndex = Math.floor(Math.random() * pairings.length);
    return pairings[randomIndex];
  }
}

export const storage = new MemStorage();

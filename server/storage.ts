import { type User, type InsertUser, type FontPairing, type InsertFontPairing } from "@shared/schema";
import { randomUUID } from "crypto";

interface GoogleFont {
  family: string;
  variants: string[];
  subsets: string[];
  category: string;
}

interface GoogleFontsResponse {
  items: GoogleFont[];
}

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
  private googleFonts: GoogleFont[] = [];
  private lastFetch: Date | null = null;
  private readonly CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

  constructor() {
    this.users = new Map();
    this.fontPairings = new Map();
    this.initializeFonts();
  }

  private async initializeFonts(): Promise<void> {
    await this.fetchGoogleFonts();
    this.generateFontPairings();
  }

  private async fetchGoogleFonts(): Promise<void> {
    const apiKey = process.env.GOOGLE_FONTS_API_KEY;
    if (!apiKey) {
      console.warn('GOOGLE_FONTS_API_KEY not found, using fallback fonts');
      this.createFallbackFonts();
      return;
    }

    try {
      const response = await fetch(
        `https://www.googleapis.com/webfonts/v1/webfonts?key=${apiKey}&sort=popularity`
      );

      if (!response.ok) {
        throw new Error(`Google Fonts API error: ${response.status}`);
      }

      const data: GoogleFontsResponse = await response.json();
      this.googleFonts = data.items.filter(font => 
        font.variants.includes('regular') || font.variants.includes('400')
      );
      this.lastFetch = new Date();
      
      console.log(`Loaded ${this.googleFonts.length} fonts from Google Fonts API`);
    } catch (error) {
      console.error('Error fetching Google Fonts:', error);
      this.createFallbackFonts();
    }
  }

  private createFallbackFonts(): void {
    this.googleFonts = [
      { family: 'Playfair Display', variants: ['400', '700'], subsets: ['latin'], category: 'serif' },
      { family: 'Montserrat', variants: ['400', '700'], subsets: ['latin'], category: 'sans-serif' },
      { family: 'Open Sans', variants: ['400', '600'], subsets: ['latin'], category: 'sans-serif' },
      { family: 'Lora', variants: ['400', '700'], subsets: ['latin'], category: 'serif' },
      { family: 'Inter', variants: ['400', '600'], subsets: ['latin'], category: 'sans-serif' },
      { family: 'Merriweather', variants: ['400', '700'], subsets: ['latin'], category: 'serif' },
      { family: 'Roboto', variants: ['400', '500'], subsets: ['latin'], category: 'sans-serif' },
      { family: 'Source Sans Pro', variants: ['400', '600'], subsets: ['latin'], category: 'sans-serif' },
      { family: 'Oswald', variants: ['400', '600'], subsets: ['latin'], category: 'sans-serif' },
      { family: 'Poppins', variants: ['400', '600'], subsets: ['latin'], category: 'sans-serif' }
    ];
    this.lastFetch = new Date();
  }

  private shouldRefreshFonts(): boolean {
    if (!this.lastFetch) return true;
    return (Date.now() - this.lastFetch.getTime()) > this.CACHE_DURATION;
  }

  private getFontsByCategory(category: string): GoogleFont[] {
    return this.googleFonts.filter(font => font.category === category);
  }

  private getRandomFont(category: string, excludeNames: string[] = []): GoogleFont | null {
    const availableFonts = this.getFontsByCategory(category)
      .filter(font => !excludeNames.includes(font.family));
    
    if (availableFonts.length === 0) return null;
    
    const randomIndex = Math.floor(Math.random() * availableFonts.length);
    return availableFonts[randomIndex];
  }

  private generateFontPairings(): void {
    this.fontPairings.clear();

    // Preferred fonts for different roles
    const preferredHeadingFonts = [
      'Playfair Display', 'Montserrat', 'Oswald', 'Merriweather', 'Lora', 'Crimson Pro',
      'DM Serif Display', 'Abril Fatface', 'Bebas Neue', 'Anton'
    ];

    const preferredBodyFonts = [
      'Open Sans', 'Lato', 'Source Sans Pro', 'Roboto', 'Inter', 'Nunito',
      'PT Serif', 'Crimson Text', 'Libre Baskerville', 'Domine'
    ];

    // Font pairing templates with design principles
    const pairingTemplates = [
      {
        name: 'Classic Editorial',
        description: 'Traditional serif headlines with clean sans-serif content',
        headingCategory: 'serif',
        subheadingCategory: 'sans-serif',
        bodyCategory: 'sans-serif'
      },
      {
        name: 'Modern Minimal',
        description: 'Clean geometric fonts throughout for contemporary feel',
        headingCategory: 'sans-serif',
        subheadingCategory: 'sans-serif', 
        bodyCategory: 'sans-serif'
      },
      {
        name: 'Elegant Contrast',
        description: 'Distinctive display fonts with readable body text',
        headingCategory: 'display',
        subheadingCategory: 'sans-serif',
        bodyCategory: 'serif'
      },
      {
        name: 'Professional Authority',
        description: 'Strong serif presence with modern sans-serif support',
        headingCategory: 'serif',
        subheadingCategory: 'serif',
        bodyCategory: 'sans-serif'
      }
    ];

    let pairingId = 1;

    // Generate pairings from templates
    for (const template of pairingTemplates) {
      for (let i = 0; i < 4; i++) {
        const pairing = this.createPairingFromTemplate(template, pairingId++);
        if (pairing) {
          this.fontPairings.set(pairing.id, pairing);
        }
      }
    }

    // Add some random experimental pairings
    for (let i = 0; i < 10; i++) {
      const pairing = this.createRandomPairing(pairingId++);
      if (pairing) {
        this.fontPairings.set(pairing.id, pairing);
      }
    }

    console.log(`Generated ${this.fontPairings.size} font pairings`);
  }

  private createPairingFromTemplate(template: any, id: number): FontPairing | null {
    let headingFont: GoogleFont | null = null;
    let subheadingFont: GoogleFont | null = null;
    let bodyFont: GoogleFont | null = null;

    // Get heading font
    headingFont = this.getRandomFont(template.headingCategory);
    if (!headingFont) return null;

    // Get subheading font (different from heading if same category)
    const excludeForSub = template.headingCategory === template.subheadingCategory ? [headingFont.family] : [];
    subheadingFont = this.getRandomFont(template.subheadingCategory, excludeForSub);
    if (!subheadingFont) return null;

    // Get body font (different from heading and subheading if same category)
    const excludeForBody = [headingFont.family];
    if (template.subheadingCategory === template.bodyCategory) {
      excludeForBody.push(subheadingFont.family);
    }
    bodyFont = this.getRandomFont(template.bodyCategory, excludeForBody);
    if (!bodyFont) return null;

    const pairing: FontPairing = {
      id: randomUUID(),
      name: `${template.name} ${id}`,
      heading: {
        name: headingFont.family,
        family: headingFont.family,
        category: this.capitalizeCategoryName(headingFont.category)
      },
      subheading: {
        name: subheadingFont.family,
        family: subheadingFont.family,
        category: this.capitalizeCategoryName(subheadingFont.category)
      },
      body: {
        name: bodyFont.family,
        family: bodyFont.family,
        category: this.capitalizeCategoryName(bodyFont.category)
      },
      description: template.description
    };

    return pairing;
  }

  private createRandomPairing(id: number): FontPairing | null {
    const headingCategories = ['serif', 'sans-serif', 'display'];
    const headingCategory = headingCategories[Math.floor(Math.random() * headingCategories.length)];
    
    const headingFont = this.getRandomFont(headingCategory);
    if (!headingFont) return null;

    // Choose complementary categories for subheading and body
    const subheadingCategory = headingCategory === 'serif' ? 'sans-serif' : 
                              Math.random() > 0.5 ? 'sans-serif' : 'serif';
    
    const subheadingFont = this.getRandomFont(subheadingCategory, [headingFont.family]);
    if (!subheadingFont) return null;

    const bodyCategory = 'sans-serif'; // Body is usually sans-serif for readability
    const bodyFont = this.getRandomFont(bodyCategory, [headingFont.family, subheadingFont.family]);
    if (!bodyFont) return null;

    const pairing: FontPairing = {
      id: randomUUID(),
      name: `Dynamic Pairing ${id}`,
      heading: {
        name: headingFont.family,
        family: headingFont.family,
        category: this.capitalizeCategoryName(headingFont.category)
      },
      subheading: {
        name: subheadingFont.family,
        family: subheadingFont.family,
        category: this.capitalizeCategoryName(subheadingFont.category)
      },
      body: {
        name: bodyFont.family,
        family: bodyFont.family,
        category: this.capitalizeCategoryName(bodyFont.category)
      },
      description: `Creative combination of ${headingFont.category} headlines with ${bodyFont.category} body text for modern design.`
    };

    return pairing;
  }

  private capitalizeCategoryName(category: string): string {
    switch (category) {
      case 'sans-serif':
        return 'Sans Serif';
      case 'serif':
        return 'Serif';
      case 'display':
        return 'Display';
      case 'handwriting':
        return 'Handwriting';
      case 'monospace':
        return 'Monospace';
      default:
        return category.charAt(0).toUpperCase() + category.slice(1);
    }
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
    if (this.shouldRefreshFonts()) {
      await this.fetchGoogleFonts();
      this.generateFontPairings();
    }
    return Array.from(this.fontPairings.values());
  }

  async getFontPairing(id: string): Promise<FontPairing | undefined> {
    if (this.shouldRefreshFonts()) {
      await this.fetchGoogleFonts();
      this.generateFontPairings();
    }
    return this.fontPairings.get(id);
  }

  async createFontPairing(insertPairing: InsertFontPairing): Promise<FontPairing> {
    const id = randomUUID();
    const pairing: FontPairing = { ...insertPairing, id };
    this.fontPairings.set(id, pairing);
    return pairing;
  }

  async getRandomFontPairing(): Promise<FontPairing> {
    if (this.shouldRefreshFonts()) {
      await this.fetchGoogleFonts();
      this.generateFontPairings();
    }
    
    if (this.fontPairings.size === 0) {
      throw new Error('No font pairings available');
    }
    
    const pairings = Array.from(this.fontPairings.values());
    const randomIndex = Math.floor(Math.random() * pairings.length);
    return pairings[randomIndex];
  }
}

export const storage = new MemStorage();

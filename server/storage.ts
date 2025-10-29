import { randomUUID } from "crypto";

export interface HistoryItem {
  id: string;
  imageUrl: string;
  prompt: string;
  timestamp: string;
  metadata: {
    style: string;
    bedrooms: number;
    bathrooms: number;
    additionalRooms: string[];
    colorScheme: string;
    specialFeatures: string[];
    viewType: string;
  };
}

export interface IStorage {
  history: HistoryItem[];
}

export class MemStorage implements IStorage {
  public history: HistoryItem[];

  constructor() {
    this.history = [];
  }
}

export const storage = new MemStorage();

  getHistory(): HistoryItem[] {
    return this.history;
  }

  addToHistory(item: HistoryItem): void {
    this.history.push(item);
  }
}

export const storage = new MemStorage();

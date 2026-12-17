import { Injectable } from '@angular/core';
import type { DifficultyLevel } from '../components/selector-difficulty/selector-difficulty';

interface TypingPassage {
  id: string;
  text: string;
}

type TypingData = Record<DifficultyLevel, TypingPassage[]>;

@Injectable({ providedIn: 'root' })
export class TypingTextService {
  private readonly dataPath = '/data/data.json';
  private cache: TypingData | null = null;

  async loadText(difficulty: DifficultyLevel): Promise<string> {
    const data = await this.getData();
    const texts = data[difficulty];

    if (!texts?.length) {
      throw new Error(`Nenhum texto encontrado para: ${difficulty}`);
    }

    const index = Math.floor(Math.random() * texts.length);
    return texts[index].text;
  }

  private async getData(): Promise<TypingData> {
    if (this.cache) return this.cache;

    const response = await fetch(this.dataPath);
    if (!response.ok) {
      throw new Error(`Erro ao carregar: ${response.status}`);
    }

    this.cache = (await response.json()) as TypingData;
    return this.cache;
  }
}

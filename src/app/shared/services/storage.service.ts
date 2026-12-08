import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly isBrowser = typeof window !== 'undefined' && typeof localStorage !== 'undefined';

  get<T>(key: string, fallback: T): T {
    if (!this.isBrowser) return fallback;

    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  }

  set<T>(key: string, value: T): void {
    if (!this.isBrowser) return;

    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
        console.error(`Failed to set item in localStorage for key: ${key}`);
    }
  }

  remove(key: string): void {
    if (!this.isBrowser) return;
    localStorage.removeItem(key);
  }
}
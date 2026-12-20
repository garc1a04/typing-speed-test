import type { OnDestroy } from '@angular/core';
import { computed, inject, Injectable, signal } from '@angular/core';
import type { TypingMode } from '../components/selector-mode/selector-mode';
import {
  calculateAccuracy,
  calculateWpm,
  countCorrectChars,
  formatTime,
} from '../utils/typing-metrics.utils';
import { TypingTimerService } from './typing-timer.service';
import { StorageService } from '../../../shared/services/storage.service';

export type TypingStatus = 'idle' | 'countdown' | 'running' | 'finished';

const TIMED_MODE_SECONDS = 60;
const START_DELAY_SECONDS = 3;

@Injectable({ providedIn: 'root' })
export class TypingEngineService implements OnDestroy {
  readonly text = signal('');
  private readonly typed = signal('');
  private readonly totalKeystrokes = signal(0);
  private readonly correctKeystrokes = signal(0);

  private readonly timer = inject(TypingTimerService);
  private readonly storage = inject(StorageService);

  readonly mode = signal<TypingMode>('timed');
  readonly status = signal<TypingStatus>('idle');
  readonly personalBest = signal(this.storage.get<number>('personal-best', 0));
  readonly isNewPersonalBest = signal(false);

  readonly countdown = this.timer.countdown;
  readonly elapsedSeconds = this.timer.elapsedSeconds;

  readonly characters = computed(() => this.text().split(''));
  readonly currentIndex = computed(() => this.typed().length);
  readonly typedText = this.typed.asReadonly();

  readonly isFinished = computed(
    () =>
      this.status() === 'finished' ||
      (this.text().length > 0 && this.currentIndex() >= this.text().length),
  );

  readonly correctCharsCount = computed(() => countCorrectChars(this.typed(), this.characters()));
  readonly incorrectCharsCount = computed(() =>
    Math.max(0, this.currentIndex() - this.correctCharsCount()),
  );

  readonly accuracy = computed(() =>
    calculateAccuracy(this.correctKeystrokes(), this.totalKeystrokes()),
  );

  readonly wpm = computed(() => calculateWpm(this.correctCharsCount(), this.elapsedSeconds()));

  readonly formattedTime = computed(() => {
    if (this.mode() === 'timed') {
      const seconds = Math.max(0, TIMED_MODE_SECONDS - this.elapsedSeconds());
      return formatTime(seconds);
    }

    return formatTime(this.elapsedSeconds());
  });

  loadText(text: string): void {
    this.text.set(text);
    this.resetTypingState();
  }

  setMode(mode: TypingMode): void {
    this.mode.set(mode);
  }

  startWithDelay(): void {
    this.resetTypingState();
    this.status.set('countdown');

    this.timer.startCountdown(START_DELAY_SECONDS, () => {
      this.status.set('running');
      this.timer.startElapsed((elapsed) => {
        if (this.mode() === 'timed' && elapsed >= TIMED_MODE_SECONDS) {
          this.finish();
        }
      });
    });
  }

  registerKey(key: string): void {
    if (this.status() !== 'running' || this.isFinished()) return;

    if (key === 'Backspace') {
      this.typed.update((prev) => prev.slice(0, -1));
      return;
    }

    if (key.length === 1) {
      const expected = this.characters()[this.currentIndex()];
      this.totalKeystrokes.update((n) => n + 1);
      if (key === expected) {
        this.correctKeystrokes.update((n) => n + 1);
      }
      this.typed.update((prev) => prev + key);

      if (this.currentIndex() >= this.text().length && this.text().length > 0) {
        this.finish();
      }
    }
  }

  isCharCorrect(index: number): boolean {
    return this.typed()[index] === this.characters()[index];
  }

  reset(newText?: string): void {
    this.timer.reset();
    if (newText !== undefined) {
      this.text.set(newText);
    }
    this.status.set('idle');
    this.resetTypingState();
  }

  private finish(): void {
    const currentWpm = this.wpm();
    const isNewRecord = currentWpm > this.personalBest();
    this.isNewPersonalBest.set(isNewRecord);

    if (isNewRecord) {
      this.personalBest.set(currentWpm);
      this.storage.set('personal-best', currentWpm);
    }

    this.timer.stop();
    this.status.set('finished');
  }

  private resetTypingState(): void {
    this.typed.set('');
    this.totalKeystrokes.set(0);
    this.correctKeystrokes.set(0);
    this.isNewPersonalBest.set(false);
    this.timer.elapsedSeconds.set(0);
  }

  ngOnDestroy(): void {
    this.timer.stop();
  }
}

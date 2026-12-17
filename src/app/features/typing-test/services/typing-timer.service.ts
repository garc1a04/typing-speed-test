import type { OnDestroy } from '@angular/core';
import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TypingTimerService implements OnDestroy {
  readonly countdown = signal(0);
  readonly elapsedSeconds = signal(0);

  private timerId: ReturnType<typeof setInterval> | null = null;

  startCountdown(seconds: number, onComplete: () => void): void {
    this.stop();
    this.elapsedSeconds.set(0);
    this.countdown.set(seconds);

    this.timerId = setInterval(() => {
      const next = this.countdown() - 1;
      if (next > 0) {
        this.countdown.set(next);
        return;
      }

      this.countdown.set(0);
      this.stop();
      onComplete();
    }, 1000);
  }

  startElapsed(onTick?: (elapsedSeconds: number) => void): void {
    this.stop();
    this.timerId = setInterval(() => {
      const nextSeconds = this.elapsedSeconds() + 1;
      this.elapsedSeconds.set(nextSeconds);
      onTick?.(nextSeconds);
    }, 1000);
  }

  reset(): void {
    this.stop();
    this.countdown.set(0);
    this.elapsedSeconds.set(0);
  }

  stop(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  ngOnDestroy(): void {
    this.stop();
  }
}

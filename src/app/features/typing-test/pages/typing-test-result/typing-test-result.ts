import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import confetti from 'canvas-confetti';
import { ButtonAction } from '../../../../shared/components/button-action/button-action';
import { TypingHeader } from '../../components/typing-header/typing-header';

const CONFETTI_COLORS = ['#177dff', '#4dd67b', '#f4dc73', '#d64d5b', '#a855f7', '#ff8c42'];
const CONFETTI_DURATION_MS = 2000;
const CONFETTI_INTERVAL_MS = 40;

@Component({
  selector: 'app-typing-test-result',
  imports: [ButtonAction, TypingHeader],
  templateUrl: './typing-test-result.html',
  styleUrl: './typing-test-result.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TypingTestResult {
  private readonly destroyRef = inject(DestroyRef);

  readonly wpm = input<number>(0);
  readonly accuracy = input<number>(100);
  readonly correctChars = input<number>(0);
  readonly incorrectChars = input<number>(0);
  readonly isNewPersonalBest = input<boolean>(false);
  readonly personalBestScore = input.required<number>();
  readonly restart = output<void>();

  constructor() {
    let animationFrameId: number | null = null;

    this.destroyRef.onDestroy(() => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
      if (typeof window !== 'undefined') {
        confetti.reset();
      }
    });

    effect(() => {
      if (!this.isNewPersonalBest() || typeof window === 'undefined') return;

      const end = Date.now() + CONFETTI_DURATION_MS;
      let lastEmit = 0;
      const frame = (timestamp: number): void => {
        if (timestamp - lastEmit >= CONFETTI_INTERVAL_MS) {
          lastEmit = timestamp;
          void confetti({
            particleCount: 4,
            angle: 270,
            spread: 120,
            startVelocity: 8,
            gravity: 0.95,
            decay: 0.8,
            ticks: 700,
            scalar: 0.9,
            drift: (Math.random() - 0.5) * 0.4,
            origin: { x: Math.random(), y: -0.02 },
            colors: CONFETTI_COLORS,
            shapes: ['square', 'circle'],
            disableForReducedMotion: true,
          });
        }

        if (Date.now() < end) {
          animationFrameId = requestAnimationFrame(frame);
        }
      };

      animationFrameId = requestAnimationFrame(frame);
    });
  }

  onRestart(): void {
    this.restart.emit();
  }
}

import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { PersonalBestBadge } from '../personal-best-badge/personal-best-badge';
import {
  type DifficultyLevel,
  SelectorDifficulty,
} from '../selector-difficulty/selector-difficulty';
import { SelectorMode, type TypingMode } from '../selector-mode/selector-mode';
import { TypingMetrics } from '../typing-metrics/typing-metrics';

@Component({
  selector: 'app-typing-header',
  imports: [PersonalBestBadge, SelectorDifficulty, SelectorMode, TypingMetrics],
  templateUrl: './typing-header.html',
  styleUrl: './typing-header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TypingHeader {
  readonly wpm = input<number>(0);
  readonly accuracy = input<number>(100);
  readonly time = input<string | number>('00:00');
  readonly personalBestScore = input.required<number>();
  readonly showControls = input<boolean>(true);
  readonly difficultyChange = output<DifficultyLevel>();
  readonly modeChange = output<TypingMode>();

  onDifficultyChange(level: DifficultyLevel): void {
    this.difficultyChange.emit(level);
  }

  onModeChange(mode: TypingMode): void {
    this.modeChange.emit(mode);
  }
}

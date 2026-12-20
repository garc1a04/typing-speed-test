import { ChangeDetectionStrategy, Component, inject, signal, viewChild } from '@angular/core';
import type { DifficultyLevel } from '../../components/selector-difficulty/selector-difficulty';
import type { TypingMode } from '../../components/selector-mode/selector-mode';
import { TypingAction } from '../../components/typing-action/typing-action';
import { TypingHeader } from '../../components/typing-header/typing-header';
import { TypingStart } from '../../components/typing-start/typing-start';
import { TypingEngineService } from '../../services/typing-engine.service';
import { TypingTextService } from '../../services/typing-random-text.service';
import { ButtonAction } from '../../../../shared/components/button-action/button-action';
import { StorageService } from '../../../../shared/services/storage.service';

@Component({
  selector: 'app-typing-test',
  imports: [TypingAction, TypingHeader, TypingStart, ButtonAction],
  providers: [TypingTextService],
  templateUrl: './typing-test.html',
  styleUrl: './typing-test.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TypingTest {
  protected readonly difficulty = signal<DifficultyLevel>('easy');
  protected readonly engine = inject(TypingEngineService);
  protected readonly randomText = inject(TypingTextService);
  private readonly storage = inject(StorageService);
  protected readonly text = signal<string>('');
  protected readonly isStarted = signal(false);
  readonly personalBest = signal(this.storage.get<number>('personal-best', 0));
  private readonly typingAction = viewChild(TypingAction);

  onDifficultyChange(level: DifficultyLevel): void {
    if (this.isStarted()) return;
    this.difficulty.set(level);
  }

  onModeChange(mode: TypingMode): void {
    if (this.isStarted()) return;
    this.engine.setMode(mode);
  }

  async onStart(): Promise<void> {
    if (this.isStarted()) return;
    this.isStarted.set(true);
    this.typingAction()?.focusInput();
    const text = await this.randomText.loadText(this.difficulty());
    this.text.set(text);
    this.engine.loadText(text);
    this.engine.startWithDelay();
  }

  onRestart(): void {
    this.isStarted.set(false);
    this.engine.reset();
  }
}

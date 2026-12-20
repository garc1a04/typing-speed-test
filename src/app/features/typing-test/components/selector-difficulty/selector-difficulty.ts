import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { ButtonSelector } from '../../../../shared/components/button-selector/button-selector';
import { Dropdown, type DropdownOption } from '../../../../shared/components/dropdown/dropdown';
import { Selector } from '../../../../shared/components/selector/selector';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

@Component({
  selector: 'app-selector-difficulty',
  imports: [Selector, ButtonSelector, Dropdown],
  templateUrl: './selector-difficulty.html',
  styleUrl: './selector-difficulty.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectorDifficulty {
  readonly difficultySelected = output<DifficultyLevel>();

  protected readonly selectedLevel = signal<DifficultyLevel>('easy');
  protected readonly options: readonly DropdownOption<DifficultyLevel>[] = [
    { label: 'Easy', value: 'easy' },
    { label: 'Medium', value: 'medium' },
    { label: 'Hard', value: 'hard' },
  ];

  selectDifficulty(level: string): void {
    this.selectedLevel.set(level as DifficultyLevel);
    this.difficultySelected.emit(level as DifficultyLevel);
  }
}

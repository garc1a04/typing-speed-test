import type { ElementRef, OnInit } from '@angular/core';
import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  viewChild,
  viewChildren,
} from '@angular/core';
import { TypingListenerDirective } from '../../directives/typing-listener.directive';
import { TypingEngineService } from '../../services/typing-engine.service';

@Component({
  selector: 'app-typing-action',
  imports: [TypingListenerDirective],
  templateUrl: './typing-action.html',
  styleUrl: './typing-action.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TypingAction implements OnInit {
  readonly engine = inject(TypingEngineService);
  readonly change_text = input<string>('');
  readonly active_typing = input<boolean>(false);

  private readonly hiddenInput = viewChild<ElementRef<HTMLInputElement>>('hiddenInput');
  private readonly gameContainer = viewChild<ElementRef<HTMLElement>>('gameContainer');
  private readonly charElements = viewChildren<ElementRef<HTMLSpanElement>>('charEl');
  constructor() {
    effect(() => {
      const text = this.change_text();
      if (text) this.engine.loadText(text);
    });

    effect(() => {
      const index = this.engine.currentIndex();
      const container = this.gameContainer()?.nativeElement;
      if (!container) return;

      if (index === 0) {
        container.scrollTop = 0;
        return;
      }

      const activeChar = this.charElements()[index]?.nativeElement;
      if (!activeChar) return;

      const charTop = activeChar.offsetTop;
      const charBottom = charTop + activeChar.offsetHeight;
      const viewTop = container.scrollTop;
      const viewBottom = viewTop + container.clientHeight;

      if (charBottom > viewBottom) {
        container.scrollTo({
          top: Math.max(0, charTop - container.clientHeight / 3),
          behavior: 'smooth',
        });
      } else if (charTop < viewTop) {
        container.scrollTo({
          top: charTop,
          behavior: 'smooth',
        });
      }
    });
  }

  ngOnInit(): void {
    if (!this.change_text() && !this.engine.text()) {
      this.engine.loadText(
        'The archaeological expedition unearthed artifacts that complicated prevailing theories about Bronze Age trade networks. Obsidian from Anatolia, lapis lazuli from Afghanistan, and amber from the Baltic—all discovered in a single Mycenaean tomb—suggested commercial connections far more extensive than previously hypothesized. "We\'ve underestimated ancient peoples\' navigational capabilities and their appetite for luxury goods," the lead researcher observed. "Globalization isn\'t as modern as we assume."',
      );
    }
  }

  focusInput(): void {
    this.hiddenInput()?.nativeElement.focus({ preventScroll: true });
  }

  onInput(event: Event): void {
    const inputEl = event.target as HTMLInputElement;
    const value = inputEl.value;
    if (!value) return;

    for (const char of value) {
      this.engine.registerKey(char);
    }
    inputEl.value = '';
  }

  onBackspace(event: Event): void {
    event.preventDefault();
    this.engine.registerKey('Backspace');
  }
}

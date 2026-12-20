import { Directive, output } from '@angular/core';

@Directive({
  selector: '[appTypingListenerDirective]',
  host: {
    '(window:keydown)': 'onKeyDown($event)',
  },
})
export class TypingListenerDirective {
  readonly keyPressed = output<string>();

  onKeyDown(event: KeyboardEvent): void {
    if (
      event.ctrlKey ||
      event.altKey ||
      event.metaKey ||
      event.target instanceof HTMLInputElement ||
      event.target instanceof HTMLTextAreaElement
    ) {
      return;
    }

    if (event.key === 'Backspace' || event.key.length === 1) {
      event.preventDefault();
      this.keyPressed.emit(event.key);
    }
  }
}

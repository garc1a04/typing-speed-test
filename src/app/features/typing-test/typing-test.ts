import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-typing-test',
  imports: [],
  templateUrl: './typing-test.html',
  styleUrl: './typing-test.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TypingTest {}

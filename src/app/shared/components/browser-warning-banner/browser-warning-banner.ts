import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { StorageService } from '../../services/storage.service';
import { isSupportedBrowser } from '../../utils/browser-support.util';

const DISMISSED_STORAGE_KEY = 'browser-warning-dismissed';

@Component({
  selector: 'app-browser-warning-banner',
  templateUrl: './browser-warning-banner.html',
  styleUrl: './browser-warning-banner.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrowserWarningBanner {
  private readonly storage = inject(StorageService);
  private readonly isBrowserSupported = isSupportedBrowser(
    typeof navigator !== 'undefined' ? navigator.userAgent : '',
  );
  private readonly dismissed = signal(this.storage.get<boolean>(DISMISSED_STORAGE_KEY, false));

  readonly visible = computed(() => !this.isBrowserSupported && !this.dismissed());

  dismiss(): void {
    this.dismissed.set(true);
    this.storage.set(DISMISSED_STORAGE_KEY, true);
  }
}

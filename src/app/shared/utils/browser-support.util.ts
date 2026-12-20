const UNSUPPORTED_BROWSER_PATTERN =
  /SamsungBrowser|MiuiBrowser|UCBrowser|HuaweiBrowser|VivoBrowser|HeyTapBrowser|OppoBrowser|QQBrowser|baiduboxapp|Instagram|FBAN|FBAV|Line\/|TikTok|BytedanceWebview|;\s*wv\)/i;

const STANDARD_BROWSER_PATTERN =
  /Chrome\/|CriOS\/|Firefox\/|FxiOS\/|Safari\/|Edg\/|EdgA\/|EdgiOS\/|OPR\//i;

/**
 * Checks whether the current User-Agent belongs to a standard browser
 * (Chrome, Firefox, Safari, Edge, Opera) without force-dark wrappers or in-app WebViews.
 */
export function isSupportedBrowser(userAgent: string): boolean {
  if (!userAgent) return true;
  if (UNSUPPORTED_BROWSER_PATTERN.test(userAgent)) return false;
  return STANDARD_BROWSER_PATTERN.test(userAgent);
}

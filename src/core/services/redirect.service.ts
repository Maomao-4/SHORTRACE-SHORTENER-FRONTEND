import { REDIRECT_API_URL } from '@core/config';
import { composePathUrl } from '@core/utils/url';

type Fetcher = typeof fetch;

export class RedirectService {
  constructor(
    private readonly baseUrl = REDIRECT_API_URL,
    private readonly fetcher: Fetcher = globalThis.fetch.bind(globalThis)
  ) {}

  public buildRedirectUrl(code: string): string {
    return composePathUrl(this.baseUrl, encodeURIComponent(code));
  }

  public async codeExists(code: string): Promise<boolean> {
    if (!this.baseUrl) {
      throw new Error('VITE_REDIRECT_API_URL is not configured.');
    }

    const response = await this.fetcher(this.buildRedirectUrl(code), {
      method: 'HEAD',
      redirect: 'manual'
    });

    if (response.status === 204 || response.status === 200 || response.status === 302) {
      return true;
    }

    if (response.status === 404) {
      return false;
    }

    throw new Error('Could not validate this short link.');
  }
}

export const redirectService = new RedirectService();

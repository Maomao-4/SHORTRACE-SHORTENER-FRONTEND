import { SHORTEN_API_URL } from '@core/config';
import { buildShortenEndpoint, isHttpUrl } from '@core/utils/url';

type Fetcher = typeof fetch;

export interface ShortenResponse {
  shortUrl: string;
}

interface ErrorResponse {
  error?: string;
  message?: string;
}

export class ShortenerService {
  constructor(
    private readonly baseUrl = SHORTEN_API_URL,
    private readonly fetcher: Fetcher = globalThis.fetch.bind(globalThis)
  ) {}

  public async shorten(url: string): Promise<ShortenResponse> {
    const cleanUrl = url.trim();

    if (!this.baseUrl) {
      throw new Error('VITE_SHORTEN_API_URL is not configured.');
    }

    if (!isHttpUrl(cleanUrl)) {
      throw new Error('Enter a valid URL starting with http:// or https://.');
    }

    const response = await this.fetcher(buildShortenEndpoint(this.baseUrl), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        url: cleanUrl
      })
    });

    const payload = (await response.json().catch(() => ({}))) as Partial<ShortenResponse> &
      ErrorResponse;

    if (!response.ok) {
      throw new Error(payload.error ?? payload.message ?? 'The URL could not be shortened.');
    }

    if (!payload.shortUrl) {
      throw new Error('The shorten service did not return a short URL.');
    }

    return {
      shortUrl: payload.shortUrl
    };
  }
}

export const shortenerService = new ShortenerService();

import { describe, expect, it } from 'vitest';
import { buildShortenEndpoint, composePathUrl, isHttpUrl, readCodeFromPath } from './url';

describe('url utilities', () => {
  it('composes paths without duplicate slashes', () => {
    expect(composePathUrl('https://api.example.com/dev/', '/abc123')).toBe(
      'https://api.example.com/dev/abc123'
    );
  });

  it('uses an existing shorten endpoint when the env var already includes it', () => {
    expect(buildShortenEndpoint('https://api.example.com/dev/shorten')).toBe(
      'https://api.example.com/dev/shorten'
    );
  });

  it('adds /shorten when the env var is only the API base URL', () => {
    expect(buildShortenEndpoint('https://api.example.com/dev')).toBe(
      'https://api.example.com/dev/shorten'
    );
  });

  it('reads the redirect code from /short/{codigo}', () => {
    expect(readCodeFromPath('/short/abc123')).toBe('abc123');
  });

  it('rejects non-http URLs', () => {
    expect(isHttpUrl('ftp://example.com')).toBe(false);
    expect(isHttpUrl('https://example.com')).toBe(true);
  });
});


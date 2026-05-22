export const normalizeBaseUrl = (value: string): string => value.replace(/\/+$/, '');

export const composePathUrl = (baseUrl: string, path: string): string => {
  const cleanBaseUrl = normalizeBaseUrl(baseUrl);
  const cleanPath = path.replace(/^\/+/, '');

  return `${cleanBaseUrl}/${cleanPath}`;
};

export const buildShortenEndpoint = (baseUrl: string): string => {
  const cleanBaseUrl = normalizeBaseUrl(baseUrl);

  if (cleanBaseUrl.endsWith('/shorten')) {
    return cleanBaseUrl;
  }

  return composePathUrl(cleanBaseUrl, 'shorten');
};

export const readCodeFromPath = (pathname: string): string | null => {
  const match = /^\/short\/([^/]+)\/?$/.exec(pathname);

  if (!match?.[1]) {
    return null;
  }

  return decodeURIComponent(match[1]);
};

export const isHttpUrl = (value: string): boolean => {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};


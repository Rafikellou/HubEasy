import type { Client } from '@/content/site';

/** A client's logo in the site's neutral style: dark silhouette, or greyscale for block logos. */
export function ClientLogo({ client, scale = 1 }: { client: Client; scale?: number }) {
  const height = Math.round(client.height * scale);
  return (
    // eslint-disable-next-line @next/next/no-img-element -- small static logos, SVG mostly
    <img
      src={client.logo}
      alt={client.name}
      width={Math.round((client.w / client.h) * height)}
      height={height}
      loading="lazy"
      className={client.mono ? 'brightness-0 opacity-70' : 'grayscale opacity-80'}
      style={{ height, width: 'auto' }}
    />
  );
}

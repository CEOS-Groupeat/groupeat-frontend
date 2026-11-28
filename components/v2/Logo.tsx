import Image from 'next/image';

const logoSizes = {
  wordmark: { width: 96, height: 24 },
  symbol: { width: 32, height: 32 },
  lockup: { width: 133, height: 32 },
} as const;

type LogoProps = {
  variant?: keyof typeof logoSizes;
  type?: 'brand' | 'black' | 'white';
};

export function Logo({ variant = 'wordmark', type = 'brand' }: LogoProps) {
  return (
    <Image
      src={`/logos/v2/${variant}-${type}.svg`}
      alt="Groupeat"
      {...logoSizes[variant]}
      unoptimized
    />
  );
}

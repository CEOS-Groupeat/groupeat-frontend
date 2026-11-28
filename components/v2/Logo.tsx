import Image from 'next/image';

const wordmarkSources = {
  brand: '/logos/v2/wordmark-brand.svg',
  black: '/logos/v2/wordmark-black.svg',
  white: '/logos/v2/wordmark-white.svg',
} as const;

type LogoProps = {
  type?: keyof typeof wordmarkSources;
};

export function Logo({ type = 'brand' }: LogoProps) {
  return (
    <Image
      src={wordmarkSources[type]}
      alt="Groupeat"
      width={96}
      height={24}
      unoptimized
    />
  );
}

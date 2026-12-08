import Image, { type ImageProps } from 'next/image'

type ResponsiveImageProps = Omit<ImageProps, 'src'> & {
  src: string
  originalWidth?: number
  sourceWidths?: number[]
}

export function ResponsiveImage({
  src,
  sizes,
  originalWidth = 1000,
  sourceWidths = [400, 640],
  ...props
}: ResponsiveImageProps) {
  if (!src.startsWith('/') || !src.endsWith('.webp')) {
    return <Image src={src} sizes={sizes} {...props} />
  }

  const imageBase = src.slice(0, -5)
  const srcSet = [
    ...sourceWidths.map((width) => `${imageBase}-${width}.webp ${width}w`),
    `${src} ${originalWidth}w`,
  ].join(', ')

  return (
    <picture>
      <source type="image/webp" srcSet={srcSet} sizes={sizes} />
      <Image src={src} sizes={sizes} {...props} />
    </picture>
  )
}

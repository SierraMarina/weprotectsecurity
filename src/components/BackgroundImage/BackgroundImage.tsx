import Image, { StaticImageData } from "next/image";

type BackgroundImageProps = {
  className?: string;
  src: StaticImageData;
  alt: string;
};

const BackgroundImage: React.FC<BackgroundImageProps> = ({
  className,
  src,
  alt,
}) => {
  return (
    <Image
      className={`
        object-cover
        ${className}
      `}
      src={src}
      alt={alt}
      sizes="120rem"
      fill={true}
      priority={true}
      placeholder="blur"
    />
  );
};

export default BackgroundImage;

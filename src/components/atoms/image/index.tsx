type ImageProps = {
  src: string;
  alt: string;
  className?: string;
  width?: string | number;
  height?: string | number;
};

const Image = ({ src, alt, className = '', width, height }: ImageProps) => {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      width={width}
      height={height}
    />
  );
};

export default Image;

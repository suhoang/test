import Image from "../../atoms/image";

const ImageWithText = ({src, title, text}: {src: string; title: string; text: string}) => {
    return (
        <div className='relative'>
              <Image src={src} alt={title} />
              <span className='bg-orange1 absolute bottom-[0] left-[0] p-[0.3rem_0.8rem] text-white'>
                {text}
              </span>
            </div>
    )
}

export default ImageWithText;
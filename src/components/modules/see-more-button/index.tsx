import Button from "../../atoms/button";

const SeeMoreButton = ({handleSeeMore}: {handleSeeMore: () => void}) => {
    return (<div className='mt-6 flex justify-center'>
          <Button onClick={handleSeeMore} variant='primary' size='lg'>
            コラムをもっと見る
          </Button>
        </div>)
}

export default SeeMoreButton;
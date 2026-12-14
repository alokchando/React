import Button from "./Button";
import Description from "./Description";
import Img from "./Img";




const Card = ({animal }) => {
  return (
    <div className="h-80 w-50 border-2 flex flex-col gap-5 p-2">
      <Img animalImg={animal.img}/>
      <Description description={animal.description}/>
      <Button name={animal.name}/>
    </div>
  );
};

export default Card;

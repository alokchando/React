const Img = ({animalImg}) => {
  return <div>
    <img
        src={animalImg}
        alt="Animal"
        className="w-full h-32 object-cover"
      />
  </div>;
};

export default Img;

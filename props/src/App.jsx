import Card from "./components/Card";

const animals = [
  {
    id: 1,
    name: "Lion",
    img: "https://images.unsplash.com/photo-1546182990-dffeafbe841d",
    description:
      "The lion is known as the king of the jungle. It is a powerful wild animal.",
  },
  {
    id: 2,
    name: "Elephant",
    img: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46",
    description:
      "The elephant is the largest land animal. It has a long trunk and big ears.",
  },
  {
    id: 3,
    name: "Tiger",
    img: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5",
    description:
      "The tiger is a wild animal with orange fur and black stripes. It is a skilled hunter.",
  },
];
const rows = animals.map((animal) => <Card animal={animal} key={animal.id} />);

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="gap-10 w-full max-w-6xl rounded-2xl border-2 border-black p-7 flex justify-center ">
        {rows}
      </div>
    </div>
  );
}

export default App;

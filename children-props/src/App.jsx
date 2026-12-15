import Card from "./components/Card";
import Container from "./components/Container";

function App() {
  return (
    <>
      <div className="grid place-items-center h-screen">
        <Container>
          <Card title="Student Profile" color="blue">
            <p>Name: Alok</p>
            <p>Role: Developer</p>
          </Card>
          <Card title="Learning Progress" color="green">
            <p>React: 80%</p>
          </Card>
          <Card title="Quick Actions" color="purple">
            <button className="border">Continue Learning</button>
          </Card>
        </Container>
      </div>
    </>
  );
}

export default App;

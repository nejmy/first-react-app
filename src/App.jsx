import "./App.css";
import Score from "./Score";

function App() {
  return (
    <div>
      <Score team="Hosté" points={0} />
      <Score team="Domácí" />
    </div>
  );
}

export default App;

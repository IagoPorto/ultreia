import "./App.css";
import Body from "./components/Body";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { MouseFollower } from "./components/MouseFollower";

function App() {
  return (
    <>
      <Header />
      <Body />
      <Footer />
      <MouseFollower />
    </>
  );
}

export default App;

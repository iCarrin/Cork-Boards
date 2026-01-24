import {Stage, Layer, Rect, Text} from "react-konva";

function App() {
  return(
    <div>
      <p>Hi this is practice text</p>
      <Stage width={window.innerWidth} height={window.innerHeight}>
        <Layer>
          <Text text="Hi y'all, I'm Paul!"/>
          
        </Layer>
      </Stage>
    </div>
  );
}

export default App;
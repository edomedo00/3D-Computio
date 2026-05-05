import "./App.css";
import { Canvas } from "@react-three/fiber";
// @ts-ignore
import { Robot } from "./assets/Robot-transformed";

function App() {
  return (
    <div className="flex flex-col h-screen justify-between items-center ">
      <h1 className="mt-20 text-3xl font-bold">No tutorials, no courses</h1>
      <h1 className="mt-2 text-3xl font-bold">justcode</h1>

      <Canvas className="flex-grow">
        <ambientLight intensity={0.1} />
        <directionalLight color="red" position={[0, 0, 5]} />
        {/* <mesh scale={2.5} rotation={[0, Math.PI / 4, 0]}>
          <boxGeometry />
          <meshStandardMaterial />
        </mesh> */}
        <Robot />
      </Canvas>

      <button className="mb-20 px-4 py-2 text-white rounded border-solid border-1">
        {" "}
        Press me{" "}
      </button>
    </div>
  );
}

export default App;

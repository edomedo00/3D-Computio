import "./App.css";
import { useState } from "react";
import { Canvas } from "@react-three/fiber";
// @ts-ignore
import { Robot } from "./assets/Robot-transformed";
import {
  Stage,
  OrbitControls,
  Scroll,
  ScrollControls,
  Html,
} from "@react-three/drei";
// import {
//   EffectComposer,
//   Bloom,
//   ToneMapping,
// } from "@react-three/postprocessing";

function App() {
  const [emotion, setEmotion] = useState("Smile");

  return (
    <div className="flex flex-col h-screen justify-between items-center ">
      <Canvas
        flat
        shadows
        camera={{ position: [0, 0, 20], fov: 20 }}
        className="flex-grow"
      >
        <ScrollControls pages={3}>
          <fog attach="fog" args={["black", 15, 22.5]} />
          <Stage
            intensity={0.5}
            environment="studio"
            shadows={{ type: "accumulative", bias: -0.001, intensity: Math.PI }}
            adjustCamera={false}
          >
            <Robot emotion={emotion} />
          </Stage>

          <OrbitControls
            enableZoom={false}
            minPolarAngle={Math.PI / 2}
            maxPolarAngle={Math.PI / 2}
            enableRotate={false}
            enablePan={false}
          />

          {/* this makes some parts of the model glow based on a threshold */}
          {/* <EffectComposer>
          <Bloom luminanceThreshold={10} mipmapBlur />
          <ToneMapping />
        </EffectComposer> */}

          {/* <Environment background preset="sunset" blur={0.8} /> */}

          <Scroll html style={{ width: "100%" }}>
            <div className="relative h-screen">
              <h1 className="absolute top-15 left-1/2 transform -translate-x-1/2 text-3xl font-bold z-10 ">
                No tutorials, no courses
              </h1>
              <h1 className="absolute top-25 left-1/2 transform -translate-x-1/2  text-3xl font-bold z-10">
                justcode
              </h1>

              <button
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 px-4 py-2 text-white rounded border-solid border-1 z-10"
                onMouseEnter={() => {
                  setEmotion("Angry");
                }}
                onMouseLeave={() => {
                  setEmotion("Smile");
                }}
              >
                {" "}
                Press me{" "}
              </button>
            </div>
            <div className="relative h-screen">
              <h1 className="absolute top-15 left-1/2 transform -translate-x-1/2 text-3xl font-bold z-10 ">
                Dont cry
              </h1>
              <h1 className="absolute top-25 left-1/2 transform -translate-x-1/2  text-3xl font-bold z-10">
                please
              </h1>

              <button
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 px-4 py-2 text-white rounded border-solid border-1 z-10"
                onMouseEnter={() => {
                  setEmotion("Cry");
                }}
                onMouseLeave={() => {
                  setEmotion("Smile");
                }}
              >
                {" "}
                Press me{" "}
              </button>
            </div>
            <div className="relative h-screen">
              <h1 className="absolute top-15 left-1/2 transform -translate-x-1/2 text-3xl font-bold z-10 ">
                Be a star
              </h1>
              <h1 className="absolute top-25 left-1/2 transform -translate-x-1/2  text-3xl font-bold z-10">
                here and now
              </h1>

              <button
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 px-4 py-2 text-white rounded border-solid border-1 z-10"
                onMouseEnter={() => {
                  setEmotion("Starry");
                }}
                onMouseLeave={() => {
                  setEmotion("Smile");
                }}
              >
                {" "}
                Press me{" "}
              </button>
            </div>
          </Scroll>
        </ScrollControls>
      </Canvas>
    </div>
  );
}

export default App;

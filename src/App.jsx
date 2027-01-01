// import * as Components  from './lib-components/index.js'

import { TextBorder } from "./components/mine/TextBorder/TextBorder";





export default function App() {

  return (
    <>
      <main className="relative w-full h-screen bg-black flex items-center justify-center">
        <TextBorder
          text="About"
          textColor="#fff"
          shapeColor="#222222"
          borderColor="#ffffff"
        />

      </main>
    </>
  );
};


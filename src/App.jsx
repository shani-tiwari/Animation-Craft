
import * as Components  from './lib-components/index.js'




export default function App() {

  return (
    <>
      <main className="relative w-full h-fit bg-black overflow-hidden">
        <Components.Img3dCircle/>
        <Components.SourTape/>
        <Components.SplitLetterMask/>
        <Components.SvgWaveLine/>
      </main>
    </>
  );
};




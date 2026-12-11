import * as Comps from './lib-components/index.js'





export default function App() {

  console.log('Comps')
  console.log(Comps)

  return (
    <>
      <main className="relative w-full h-[200vh] bg-black overflow-hidden">
        <Comps.Img3dCircle/>
      </main>
    </>
  );
};




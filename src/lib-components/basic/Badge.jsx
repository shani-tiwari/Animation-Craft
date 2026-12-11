
/**
 * @param {object} text
 */
export default function badge({text='PULL ME'}){
    return(
      <section className="w-full h-screen">
          <style>{css}</style>
          <button class="pull-tab"><span class="tab-paper">{text}</span></button>
      </section> 
    )
};

const css = `
  .pull-tab {
    position: absolute;
    top: 0;
    right: 1.4vw;
    width: 9.3vw;
    border: none;
    background: none;
    color: #013900;
    font: 700 1.389vw / 0.8 "Sofia Sans Condensed", sans-serif;
    letter-spacing: -0.042vw;
    cursor: pointer;
    z-index: 100;
  }

  .tab-paper {
    position: relative;
    display: block;
    height: 6.081vw;
    padding-top: 2.618vw;
    background: #f4f3ef;
    text-indent: 0.1em;
    // mask-image: linear-gradient(#000 0 0), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 15' preserveAspectRatio='none'%3E%3Cpath d='M0 0L0 11Q0 15 4.29 12.43L20.71 2.57Q25 0 29.29 2.57L45.71 12.43Q50 15 54.29 12.43L70.71 2.57Q75 0 79.29 2.57L95.71 12.43Q100 15 100 11L100 0Z'/%3E%3C/svg%3E");
    // mask-size: 100% calc(100% - 1.4vw), 100% 1.4vw;
    // mask-position: 0 0, 0 calc(100% - 0.168vw);
    --curve-height: 10.336vw;
    mask-image: linear-gradient(#000 0 0), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1456 150.5' preserveAspectRatio='none'%3E%3Cpath d='M1456 0C801.9 272 212.833 113.333 0 0Z'/%3E%3C/svg%3E");
    mask-size: 100% calc(100% - var(--curve-height) + 1px), 100% var(--curve-height);
    mask-position: 0 0, 0 100%;
    mask-repeat: no-repeat;
  }

  .tab-paper::before {
    content: "";
    position: absolute;
    top: 1.667vw;
    left: 0.556vw;
    right: 0.556vw;
    height: 0.208vw;
    background: linear-gradient(to right, currentColor 0 0.208vw, transparent 0.208vw) 0 0 / 0.417vw 100% repeat-x;
  }

  .pull-tab::before {
    content: "";
    position: absolute;
    bottom: 100%;
    left: 0;
    right: 0;
    height: 150%;
    background: #f4f3ef;
  }
`;
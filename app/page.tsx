import { Blocks, ChapterDots } from "@/components/Blocks";
import { MusicButton } from "@/components/MusicButton";
import { Opening } from "@/components/Opening";
import { SceneRunner } from "@/components/SceneRunner";
import { Stage } from "@/components/Stage";
import { coupleNames, invitation } from "@/data/invitation";

const Rule = () => (
  <div className="rule"><span /><i>✦</i><span /></div>
);

export default function Page() {
  const { names, text } = invitation;
  return (
    <>
      <header className="site-header" id="siteHeader">
        <a className="brand" href="#top" id="brand">{coupleNames}</a>
      </header>

      <Stage />
      <div className="progress" id="progress" />
      <ChapterDots />
      <div className="petals" id="petals" aria-hidden="true" />

      <main id="main">
        <section className="intro" id="top">
          <div className="intro-stage" id="introStage">
            <div className="intro-copy" id="introCopy">
              <p className="kicker" id="hEyebrow">{text.eyebrow}</p>
              <h1 id="hero-title" className="wow-shine wow-wipe">
                {names.one} <span className="amp">{names.joiner}</span> {names.two}
              </h1>
              <Rule />
            </div>
            <div className="scroll-cue" id="cue"><i /></div>
          </div>
        </section>

        <div id="blocks"><Blocks /></div>
        <div id="poruwa" aria-hidden="true" />

        <section className="finale" id="thank-you">
          <div className="finale-copy">
            <Rule />
            <h2 className="couple-h wow-shine">
              {names.one} <em>{names.joiner}</em> {names.two}
            </h2>
            <p className="sub" id="fClosing">{text.closing}</p>
            <p className="back foot" id="fFooter" />
            <p className="credit">
              Want a beautiful wedding website like this? Create yours with{" "}
              <a target="_blank" rel="noreferrer" href="https://wa.me/94707819074">invitemint</a>
            </p>
          </div>
        </section>
      </main>

      <Opening />
      <MusicButton />

      {/* sparkles and petals are drawn in here by the scene */}
      <div className="wow-fx" id="fx" aria-hidden="true" />
      <div className="wow-scroll" id="scrollHint" aria-hidden="true">
        <span>Scroll down</span>
        <svg viewBox="0 0 22 30"><path d="M3 4l8 8 8-8" /><path d="M3 14l8 8 8-8" /></svg>
      </div>

      <SceneRunner />
    </>
  );
}

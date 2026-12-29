import Retina from "./Retina";
import Board from "./Board";
import Motion from "./Motion";
import Symbol from "./Symbol";
import { me, projects, research } from "../content";

const links = [
  [me.email && `mailto:${me.email}`, me.email],
  [me.github, "GitHub"],
  [me.linkedin, "LinkedIn"],
  [me.resume, "Resume"],
].filter(([href]) => href);

export default function Home() {
  return (
    <>
      <header>
        <Retina name={me.headerName} />
        <div className="wrap intro">
          <h1>{me.intro}</h1>
          <div>
            <p>{me.about}</p>
            <ul className="links">
              {links.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}
            </ul>
          </div>
        </div>
      </header>
      <main className="wrap">
        <section aria-labelledby="projects">
          <h2 id="projects">Projects</h2>
          {projects.map((p) => (
            <article className="project" key={p.title}>
              <div className="head">
                <div>
                  <h3>{p.title}</h3>
                  <p className="status">{p.status}</p>
                </div>
                <Symbol name={p.symbol} />
              </div>
              <div className="body">
                <p className="text">{p.text}</p>
                {p.image && <div className="picture" data-motion={p.motion}><img src={p.image} alt={p.imageAlt || ""} /></div>}
                {p.demo === "board" && <Board />}
                <dl>
                  {p.part && <><dt>My part</dt><dd>{p.part}</dd></>}
                  {p.tools && <><dt>Built with</dt><dd>{p.tools}</dd></>}
                </dl>
                {(p.play || p.link) && (
                  <ul className="links">
                    {p.play && <li><a href={p.play}>Play in your browser</a></li>}
                    {p.link && <li><a href={p.link}>{p.linkText}</a></li>}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </section>
        <section aria-labelledby="research">
          <h2 id="research">Research</h2>
          <div className="research">
            {research.map((r) => (
              <article key={r.place}>
                <Symbol name={r.symbol} />
                <h3>{r.place}</h3>
                <p className="status">{r.when}</p>
                <p>{r.text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Motion />
    </>
  );
}

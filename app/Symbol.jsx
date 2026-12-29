// Line drawings of EE and BE symbols. Use one with symbol: "name" in content.js.
// Everything draws itself on scroll; "hot" parts are yellow and appear last.

const line = (d, key, extra) => <path key={key ?? d} d={d} pathLength="1" className={`line ${extra ?? ""}`.trim()} />;

const symbols = {
  neuron: [
    line("M42 38a13 13 0 1 1-26 0a13 13 0 1 1 26 0"),
    line("M19 29L8 18M12 22L14 10M28 25L31 9M30 16L40 8M16 40L3 42M20 48L10 60M14 55L4 56"),
    line("M41 43C54 48 58 62 72 66"),
    line("M72 66L86 60M72 66L88 70M72 66L80 80"),
    <circle key="n" cx="29" cy="38" r="5" className="hot" />,
    <g key="t" className="hot"><circle cx="88" cy="59" r="3.5" /><circle cx="91" cy="71" r="3.5" /><circle cx="82" cy="83" r="3.5" /></g>,
  ],
  phototransistor: [
    line("M84 48a27 27 0 1 1-54 0a27 27 0 1 1 54 0"),
    line("M48 34V62"),
    line("M48 42L66 31V6"),
    line("M48 54L66 65V90"),
    line("M65 64L55.5 63.5M65 64L60 56"),
    line("M4 20L22 32M22 32L14 31.5M22 32L18.5 25", "a", "light"),
    line("M2 36L20 48M20 48L12 47.5M20 48L16.5 41", "b", "light"),
  ],
  amplifier: [
    line("M38 16V80L86 48Z"),
    line("M15 32H38M15 64H38M86 48H95"),
    line("M44 32H52M44 64H52M48 60V68"),
    line("M15 32a5.5 5.5 0 1 1-11 0a5.5 5.5 0 1 1 11 0M15 64a5.5 5.5 0 1 1-11 0a5.5 5.5 0 1 1 11 0"),
    <g key="e" className="hot"><circle cx="9.5" cy="32" r="3" /><circle cx="9.5" cy="64" r="3" /></g>,
  ],
  eye: [
    line("M82 48a29 29 0 1 1-58 0a29 29 0 1 1 58 0"),
    line("M28 33Q12 48 28 63"),
    line("M62 26A24 24 0 0 1 62 70"),
    line("M80 40Q88 38 95 41M80 57Q88 55 95 58"),
    line("M1 38L32 41L75 53M1 58L32 55L75 43", "r", "light"),
    <ellipse key="l" cx="33" cy="48" rx="5.5" ry="12" className="hot" />,
  ],
  scanner: [
    line("M88 48a40 40 0 1 1-80 0a40 40 0 1 1 80 0"),
    line("M42 9H54V17H42Z"),
    line("M48 17L26 78M48 17L41 81M48 17L55 81M48 17L70 78", "x", "light"),
    line("M22 74Q48 90 74 74"),
    <ellipse key="b" cx="48" cy="52" rx="17" ry="11" className="hot" />,
  ],
  antibody: [
    line("M44 90V54L22 26"),
    line("M52 90V54L74 26"),
    line("M13 33L32 57"),
    line("M83 33L64 57"),
    <g key="a" className="hot"><circle cx="13" cy="22" r="6" /><circle cx="83" cy="22" r="6" /></g>,
  ],
  chamber: [
    line("M22 30H74M22 66H74"),
    line("M48 30V6M48 66V90"),
    line("M2 48H94M94 48L86 43M94 48L86 53", "r", "light"),
    <g key="i" className="hot"><circle cx="34" cy="39" r="3.5" /><circle cx="50" cy="57" r="3.5" /><circle cx="63" cy="39" r="3.5" /></g>,
  ],
};

export default function Symbol({ name }) {
  if (!symbols[name]) return null;
  return <svg className="symbol" viewBox="0 0 96 96" aria-hidden="true">{symbols[name]}</svg>;
}

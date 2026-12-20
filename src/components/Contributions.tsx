import "./styles/Contributions.css";

const contributions = [
  {
    repo: "DevTrack",
    area: "Regression testing",
    description: "Protected keyboard-shortcuts modal rendering against dashboard stacking-context regressions. The maintainer approved and merged the test; issue #2334 was closed.",
    links: [
      { label: "Merged PR #4815", url: "https://github.com/Priyanshu-byte-coder/devtrack/pull/4815" },
      { label: "Issue #2334", url: "https://github.com/Priyanshu-byte-coder/devtrack/issues/2334" },
    ],
    skills: "React · TypeScript · Vitest",
  },
  {
    repo: "Hushh Research",
    area: "Backend privacy & observability",
    description: "Added metadata-only market-cache instrumentation with regression coverage and redacted sensitive identifiers across four location-service log paths.",
    links: [
      { label: "Merged PR #1615", url: "https://github.com/hushh-labs/hushh-research/pull/1615" },
      { label: "Merged PR #2145", url: "https://github.com/hushh-labs/hushh-research/pull/2145" },
    ],
    skills: "Python · Pytest · Secure logging",
  },
  {
    repo: "Hushh Research",
    area: "Frontend component quality",
    description: "Added UI contract tests for component attributes, accessibility and behavior, including pagination, progress, popover and tabs.",
    links: [
      { label: "Merged PR #4110", url: "https://github.com/hushh-labs/hushh-research/pull/4110" },
      { label: "Merged PR #4115", url: "https://github.com/hushh-labs/hushh-research/pull/4115" },
      { label: "All merged PRs", url: "https://github.com/hushh-labs/hushh-research/pulls?q=is%3Apr+author%3AM-Rajith+is%3Amerged" },
    ],
    skills: "React · TypeScript · Component testing",
  },
];

const Contributions = () => (
  <section className="oss-section" id="contributions" aria-labelledby="oss-heading">
    <div className="oss-inner">
      <h2 id="oss-heading">Open Source <span>Contributions</span></h2>
      <p className="oss-intro">Merged upstream work in software quality, privacy and observability.</p>
      <div className="oss-summary">
        <div><strong>19</strong><span>Verified merged PRs</span></div>
        <div><strong>2</strong><span>Upstream projects</span></div>
        <div><strong>10/10</strong><span>DevTrack targeted tests passed</span></div>
      </div>
      <div className="oss-grid">
        {contributions.map((item) => (
          <article className="oss-card" key={item.area}>
            <p className="oss-repo">{item.repo}</p>
            <h3>{item.area}</h3>
            <p>{item.description}</p>
            <p className="oss-skills">{item.skills}</p>
            <div className="oss-links">
              {item.links.map(({ label, url }) => (
                <a key={url} href={url} target="_blank" rel="noopener noreferrer" data-cursor="disable">{label} ↗</a>
              ))}
            </div>
          </article>
        ))}
      </div>
      <a className="oss-all" href="https://github.com/pulls?q=is%3Apr+author%3AM-Rajith+is%3Amerged" target="_blank" rel="noopener noreferrer" data-cursor="disable">Explore merged pull requests on GitHub ↗</a>
      <p className="oss-date">GitHub snapshot · December 2026</p>
    </div>
  </section>
);

export default Contributions;

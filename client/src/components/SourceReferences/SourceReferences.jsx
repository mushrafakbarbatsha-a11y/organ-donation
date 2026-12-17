import { FiExternalLink } from "react-icons/fi";
import "./SourceReferences.css";

function SourceReferences({ sources, lastReviewed }) {
  return (
    <aside className="source-references">
      <div>
        <h2>Official references</h2>
        {lastReviewed && <p>Last reviewed: {lastReviewed}</p>}
      </div>
      <ul>
        {sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} target="_blank" rel="noreferrer">
              {source.label}
              <FiExternalLink aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default SourceReferences;

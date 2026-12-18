import { Link } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import Icon from "../components/Icon";
import { Firefly } from "../components/Flora";

export default function NotFound() {
  useDocumentTitle("Lost in the garden", "That page doesn't exist.");

  return (
    <section className="container nf">
      <div>
        <Firefly style={{ width: 64, margin: "0 auto 8px" }} />
        <h1 className="aurora-text">404</h1>
        <p>This path doesn&rsquo;t lead anywhere — the firefly you followed was lying.</p>
        <Link className="btn" to="/">
          <Icon name="home" />
          Back to the clearing
        </Link>
      </div>
    </section>
  );
}

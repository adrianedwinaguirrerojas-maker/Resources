
import Sidebar from "../components/Sidebar";
import "./style.css";

export default function Pagina1() {
  return (
    <div className="resources-contribute-layout">
      <Sidebar />

      <main className="resources-contribute-content">
        <img
          src="https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=1400"
          alt="GitHub open source contribution"
          className="resources-contribute-image"
        />

        <h1>Contribute to Resources</h1>

        <p>
          Resources is an open-source project built for developers.
          Anyone can contribute by improving components, adding new
          features, fixing bugs or enhancing existing resources.
          Follow this guide to submit your contributions.
        </p>

        <h2>1. Fork the repository</h2>

        <p>
          Visit the official repository and click the Fork button
          to create your own copy of Resources.
        </p>

        <p>
          <a
            href="https://github.com/adrianedwinaguirrerojas-maker/Resources"
            target="_blank"
            rel="noreferrer"
          >
            Open Resources Repository →
          </a>
        </p>

        <h2>2. Clone your fork</h2>

        <p>
          Download your fork to your local machine.
          Replace YOUR-USERNAME with your GitHub username.
        </p>

        <pre>
          <code>{`git clone https://github.com/YOUR-USERNAME/Resources.git

cd Resources`}</code>
        </pre>

        <h2>3. Create a new branch</h2>

        <p>
          Create a separate branch for your contribution.
        </p>

        <pre>
          <code>{`git switch -c feature/new-resource`}</code>
        </pre>

        <h2>4. Make your changes</h2>

        <p>
          Improve existing components, add new resources,
          fix bugs or introduce new features.
          Follow the existing project structure.
        </p>

        <h2>5. Commit your changes</h2>

        <p>
          Save your changes with a clear commit message.
        </p>

        <pre>
          <code>{`git add -A

git commit -m "Add new resource"`}</code>
        </pre>

        <h2>6. Push your branch</h2>

        <p>
          Upload your contribution to your GitHub fork.
        </p>

        <pre>
          <code>{`git push -u origin feature/new-resource`}</code>
        </pre>

        <h2>7. Open a Pull Request</h2>

        <p>
          Go to your fork on GitHub and click
          <strong> Contribute → Open pull request</strong>.
        </p>

        <p>
          Make sure the Pull Request targets:
        </p>

        <ul>
          <li>Base repository: adrianedwinaguirrerojas-maker/Resources</li>
          <li>Base branch: main</li>
          <li>Head branch: feature/new-resource</li>
        </ul>

        <p>
          Add a clear title and description explaining
          your contribution, then submit the Pull Request.
        </p>

        <h2>8. Review and merge</h2>

        <p>
          The project owner will review your Pull Request.
          Changes may be requested before acceptance.
          Once approved by the maintainer, your contribution
          will be merged into the main branch.
        </p>

        <h2>Contribution Guidelines</h2>

        <ul>
          <li>Keep your code clean and organized.</li>
          <li>Follow the existing project structure.</li>
          <li>Write clear commit messages.</li>
          <li>Test your changes before submitting.</li>
          <li>Avoid duplicate contributions.</li>
          <li>Respect the project's license.</li>
        </ul>

        <h2>Thank you for contributing!</h2>

        <p>
          Every contribution helps Resources grow.
          Join the project and help build better tools
          for developers around the world.
        </p>

        <p>
          <a
            href="https://github.com/adrianedwinaguirrerojas-maker/Resources"
            target="_blank"
            rel="noreferrer"
          >
            Contribute to Resources →
          </a>
        </p>
      </main>
    </div>
  );
}

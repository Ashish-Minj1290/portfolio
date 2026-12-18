import SporeField from "./SporeField";

/** Fixed atmosphere: gradient wash, plankton pool, film grain, vignette, spores. */
export default function AmbientBackground() {
  return (
    <>
      <div className="bg-layers" aria-hidden="true">
        <div className="bg-gradient" />
        <div className="bg-pool" />
        <div className="bg-grain" />
        <div className="bg-vignette" />
      </div>
      <SporeField />
    </>
  );
}

import { Helmet } from "react-helmet-async";
import { ObjectSlot } from "@/components/site/ObjectSlot";
import { objectSlotIds } from "@/content/objects";

/** DEV-only (Task 2): alle objectslots op één pagina, op wit en op lichtgrijs. Verwijderd in Task 6. */
export default function ObjectsPreview() {
  const icons = objectSlotIds.filter((id) => id !== "hero" && id !== "plan");
  return (
    <main className="min-h-screen bg-lv-surface px-4 py-10 font-sans text-lv-ink sm:px-10">
      <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
      <h1 className="mb-8 text-2xl font-semibold">Objecten (DEV)</h1>
      <div className="grid gap-8 lg:grid-cols-2">
        <section className="rounded-card bg-lv-surface p-6">
          <h2 className="mb-2 text-sm text-lv-muted">hero</h2>
          <ObjectSlot id="hero" priority className="mx-auto max-w-[560px]" />
        </section>
        <section className="rounded-card bg-white p-6 shadow-float">
          <h2 className="mb-2 text-sm text-lv-muted">plan</h2>
          <ObjectSlot id="plan" className="mx-auto max-w-[560px]" />
        </section>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
        {icons.map((id, i) => (
          <section key={id} className={i % 2 ? "rounded-card bg-white p-4 shadow-float" : "rounded-card bg-lv-surface p-4"}>
            <h2 className="mb-1 text-sm text-lv-muted">{id}</h2>
            <ObjectSlot id={id} className="mx-auto max-w-[220px]" />
          </section>
        ))}
      </div>
    </main>
  );
}

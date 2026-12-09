const background = [
  { label: "Education", value: "University of Alberta, Computing Sciences" },
  { label: "Languages", value: "English (native), French (professional), Russian (elementary)" },
  { label: "Off the clock", value: "BJJ black belt" },
];

const rowClass = "py-3 md:grid md:grid-cols-[11rem_minmax(0,1fr)] md:gap-x-10";
const termClass = "font-semibold";
const valueClass = "text-muted";

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="mt-16 border-t border-rule pt-10">
      <h2 id="education-heading" className="font-serif text-4xl font-medium tracking-tight">
        Education and languages
      </h2>
      <dl className="mt-6 divide-y divide-rule">
        {background.map((item) => (
          <div key={item.label} className={rowClass}>
            <dt className={termClass}>{item.label}</dt>
            <dd className={valueClass}>{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

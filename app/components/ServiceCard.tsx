
interface ServiceCardProps {
  title: string;
  description: string;
  number: string;
}

export default function ServiceCard({
  title,
  description,
  number,
}: ServiceCardProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 transition hover:-translate-y-2 hover:border-teal-500">

      <span className="text-sm font-bold text-teal-400">
        {number}
      </span>

      <h3 className="mt-5 text-xl font-bold text-white">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-slate-400">
        {description}
      </p>

    </div>
  );
}

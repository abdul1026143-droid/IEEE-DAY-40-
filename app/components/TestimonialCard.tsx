
interface TestimonialCardProps {
  name: string;
  role: string;
  message: string;
}

export default function TestimonialCard({
  name,
  role,
  message,
}: TestimonialCardProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

      <p className="leading-7 text-slate-300">
        "{message}"
      </p>

      <div className="mt-6 border-t border-slate-800 pt-5">

        <h3 className="font-bold text-white">
          {name}
        </h3>

        <p className="mt-1 text-sm text-teal-400">
          {role}
        </p>

      </div>

    </div>
  );
}

import { Link } from 'react-router-dom';

export const SectionTitle = ({ eyebrow, title, description, actionLabel, actionTo }) => (
  <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
    <div className="max-w-3xl space-y-2 sm:space-y-3">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="font-display text-xl text-white sm:text-3xl">{title}</h2>
      {description ? (
        <p className="text-[0.875rem] leading-6 text-slate-400 sm:text-[0.95rem] sm:leading-7">
          {description}
        </p>
      ) : null}
    </div>
    {actionLabel && actionTo ? (
      <Link to={actionTo} className="btn-ghost self-start md:w-auto">
        {actionLabel}
      </Link>
    ) : null}
  </div>
);

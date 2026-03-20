import { Link } from 'react-router-dom';

export const AccessNotice = ({ title, description, actionLabel, actionTo }) => (
  <section className="surface-panel p-4 sm:p-6">
    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <p className="eyebrow">Guest Access</p>
        <h3 className="mt-2 font-display text-xl text-white sm:mt-3 sm:text-2xl">{title}</h3>
        <p className="mt-2 text-[0.875rem] leading-6 text-slate-400 sm:mt-3 sm:text-sm sm:leading-7">
          {description}
        </p>
      </div>
      {actionLabel && actionTo ? (
        <Link to={actionTo} className="btn-secondary self-start md:w-auto">
          {actionLabel}
        </Link>
      ) : null}
    </div>
  </section>
);

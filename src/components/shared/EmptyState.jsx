export const EmptyState = ({ title, description, action }) => (
  <div className="surface-panel px-4 py-8 text-center sm:px-8 sm:py-12">
    <h3 className="font-display text-xl text-white sm:text-2xl">{title}</h3>
    <p className="mx-auto mt-2 max-w-xl text-[0.875rem] leading-6 text-slate-400 sm:mt-3 sm:text-sm sm:leading-7">
      {description}
    </p>
    {action ? <div className="mt-5 sm:mt-6">{action}</div> : null}
  </div>
);

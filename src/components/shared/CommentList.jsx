import { formatRelativeTime } from '@/lib/utils';

export const CommentList = ({ comments }) => (
  <div className="space-y-2.5 sm:space-y-3">
    {comments.map((comment) => (
      <article key={comment.id} className="list-row p-3 sm:p-4">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <img
            src={comment.avatar}
            alt={comment.displayName}
            className="h-9 w-9 rounded-full border border-slate-700 bg-slate-900 object-cover sm:h-11 sm:w-11"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-white sm:text-base">
              {comment.displayName}
            </p>
            <p className="text-[0.68rem] uppercase tracking-[0.2em] text-slate-500">
              {formatRelativeTime(comment.createdAt)}
            </p>
          </div>
        </div>
        <p className="mt-3 text-[0.875rem] leading-6 text-slate-300 sm:mt-4 sm:text-sm sm:leading-7">
          {comment.body}
        </p>
      </article>
    ))}
  </div>
);

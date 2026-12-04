export const SkeletonCard = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm animate-pulse space-y-4">
      <div className="h-48 bg-slate-200 rounded-xl w-full" />
      <div className="flex items-center space-x-3">
        <div className="h-4 bg-slate-200 rounded w-20" />
        <div className="h-4 bg-slate-200 rounded w-16" />
      </div>
      <div className="h-6 bg-slate-200 rounded w-4/5" />
      <div className="h-4 bg-slate-200 rounded w-full" />
      <div className="h-4 bg-slate-200 rounded w-2/3" />
      <div className="pt-2 flex items-center space-x-3">
        <div className="w-8 h-8 rounded-full bg-slate-200" />
        <div className="h-4 bg-slate-200 rounded w-28" />
      </div>
    </div>
  );
};

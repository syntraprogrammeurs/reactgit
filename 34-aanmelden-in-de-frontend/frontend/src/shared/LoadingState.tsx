type LoadingStateProps = {
  label: string;
};

function LoadingState({ label }: LoadingStateProps) {
  return (
    <div
      role="status"
      className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-8 text-slate-600"
    >
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-600" />
      {label}
    </div>
  );
}

export default LoadingState;

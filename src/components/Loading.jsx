function Loading({ variant = "spinner", message = "Loading movies..." }) {
  if (variant === "row") {
    return (
      <div className="flex gap-4 overflow-hidden px-4 sm:px-6 lg:px-8">
        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            className="h-72 min-w-[180px] animate-pulse rounded-md bg-zinc-900 sm:min-w-[210px]"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 bg-black text-white">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-zinc-700 border-t-red-600" />
      <p className="text-sm text-zinc-400">{message}</p>
    </div>
  );
}

export default Loading;

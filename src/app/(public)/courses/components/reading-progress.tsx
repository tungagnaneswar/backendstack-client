/**
 * Reading progress bar — thin gradient line at the top of the viewport.
 */
export function ReadingProgress({ progress }: { progress: number }) {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-violet-600 via-violet-500 to-indigo-500 transition-all duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

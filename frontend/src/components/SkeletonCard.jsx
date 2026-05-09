export default function SkeletonCard() {
  return (
    <div className="flex flex-col rounded-2xl bg-white shadow-sm border border-gray-100 overflow-hidden animate-pulse">
      <div className="h-48 w-full bg-gray-200"></div>
      <div className="p-5 flex flex-col flex-1">
        <div className="h-6 w-3/4 bg-gray-200 rounded mb-3"></div>
        <div className="h-4 w-1/2 bg-gray-200 rounded mb-4"></div>
        <div className="mt-2 grid grid-cols-2 gap-4 border-t border-gray-100 pt-4 flex-1">
          <div>
            <div className="h-3 w-20 bg-gray-200 rounded mb-2"></div>
            <div className="h-5 w-16 bg-gray-200 rounded"></div>
          </div>
          <div>
            <div className="h-3 w-20 bg-gray-200 rounded mb-2"></div>
            <div className="h-5 w-24 bg-gray-200 rounded"></div>
          </div>
        </div>
        <div className="mt-5 pt-3 flex items-center justify-between">
          <div className="h-4 w-24 bg-gray-200 rounded"></div>
          <div className="h-8 w-24 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    </div>
  );
}

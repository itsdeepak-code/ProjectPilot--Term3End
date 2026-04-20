export default function SkeletonFeed() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex flex-col h-full animate-pulse">
          {/* Image Skeleton */}
          <div className="aspect-video w-full bg-slate-200"></div>
          
          <div className="p-5 flex-grow flex flex-col">
            {/* Title Skeleton */}
            <div className="h-6 bg-slate-200 rounded-md w-3/4 mb-3"></div>
            {/* Tagline Skeleton */}
            <div className="h-4 bg-slate-200 rounded-md w-full mb-2"></div>
            <div className="h-4 bg-slate-200 rounded-md w-4/5 mb-5"></div>
            
            <div className="mt-auto space-y-4">
              <div className="flex gap-2">
                <div className="h-8 bg-slate-200 rounded-lg w-12"></div>
                <div className="h-8 bg-slate-200 rounded-lg w-12"></div>
                <div className="h-8 bg-slate-200 rounded-lg w-12"></div>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                <div className="h-4 bg-slate-200 rounded-md w-24"></div>
                <div className="h-8 bg-slate-200 rounded-full w-20"></div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

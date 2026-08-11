function Loader() {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 py-12">
      <div className="relative h-12 w-12">
        <div className="absolute top-0 left-0 h-full w-full rounded-full border-4 border-blue-100"></div>
        <div className="absolute top-0 left-0 h-full w-full rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
      </div>
      <p className="text-sm font-medium text-gray-500 animate-pulse">Loading, please wait...</p>
    </div>
  );
}

export default Loader;
function Loader({ message = 'Loading...' }) {
  return (
    <div className="rounded-3xl bg-white p-6 text-center text-slate-600 shadow-sm">
      <p>{message}</p>
    </div>
  );
}

export default Loader;

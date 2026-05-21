function Toast({ message, type = 'info' }) {
  const bg = type === 'error' ? 'bg-rose-100 text-rose-800' : 'bg-sky-100 text-sky-800';
  return (
    <div className={`rounded-2xl px-4 py-3 text-sm shadow-sm ${bg}`}>
      {message}
    </div>
  );
}

export default Toast;

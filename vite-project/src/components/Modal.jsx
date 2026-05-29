function Modal({ children, setShowForm }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">

      <div className="bg-white w-full max-w-lg rounded-3xl p-6 relative">

        <button
          onClick={() => setShowForm(false)}
          className="absolute right-5 top-3 text-3xl"
        >
          ×
        </button>

        {children}

      </div>
    </div>
  );
}

export default Modal;
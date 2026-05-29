function SummaryCard({ title, count, color }) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow">

      <h2
        className="mb-2"
        style={{ color: "var(--text-light)" }}
      >
        {title}
      </h2>

      <p
        className="text-3xl font-bold"
        style={{ color }}
      >
        {count}
      </p>

    </div>
  );
}

export default SummaryCard;
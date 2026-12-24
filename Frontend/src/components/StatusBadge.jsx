function StatusBadge({ status }) {
  const safeStatus = status || "Pending";
  return (
    <span className={`status-badge ${safeStatus.toLowerCase().replace(" ", "-")}`}>
      {safeStatus}
    </span>
  );
}

export default StatusBadge;

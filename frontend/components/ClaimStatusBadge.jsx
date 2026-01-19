export default function ClaimStatusBadge({ status }) {
  const getStatusConfig = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return {
          bg: 'bg-success',
          text: 'text-white',
          label: 'Approved'
        };
      case 'pending':
        return {
          bg: 'bg-warning',
          text: 'text-white',
          label: 'Pending'
        };
      case 'rejected':
        return {
          bg: 'bg-error',
          text: 'text-white',
          label: 'Rejected'
        };
      default:
        return {
          bg: 'bg-gray-500',
          text: 'text-white',
          label: 'Unknown'
        };
    }
  };

  const config = getStatusConfig(status);

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${config.bg} ${config.text}`}>
      {config.label}
    </span>
  );
}
import '../styles/Notification.css';

export default function Notification({ notification }) {
  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'warning':
        return '⚠';
      default:
        return 'ℹ';
    }
  };

  return (
    <div className={`notification notification-${notification.type}`}>
      <span className="notification-icon">{getIcon(notification.type)}</span>
      <span className="notification-message">{notification.message}</span>
      {notification.action && (
        <button className="notification-action" onClick={notification.action.onClick}>
          {notification.action.label}
        </button>
      )}
    </div>
  );
}

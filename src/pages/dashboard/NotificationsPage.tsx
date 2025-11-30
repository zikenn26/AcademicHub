import { Link } from 'react-router-dom';
import { Bell, Check, CheckCheck, FileText, Clock, Megaphone } from 'lucide-react';
import { Card, Button, Badge, EmptyState } from '../../components/ui/index';
import { useNotifications } from '../../contexts/NotificationContext';
import { formatRelativeTime, classNames } from '../../utils/helpers';
import type { Notification } from '../../types';

function NotificationIcon({ type }: { type: Notification['type'] }) {
  const iconClasses = "w-5 h-5";
  
  switch (type) {
    case 'new_article':
      return <FileText className={classNames(iconClasses, 'text-primary-400')} />;
    case 'deadline_reminder':
      return <Clock className={classNames(iconClasses, 'text-warning-500')} />;
    case 'digest':
      return <Megaphone className={classNames(iconClasses, 'text-accent-400')} />;
    default:
      return <Bell className={classNames(iconClasses, 'text-surface-400')} />;
  }
}

export function NotificationsPage() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-white mb-1">
            Notifications
          </h1>
          <p className="text-surface-400">
            {unreadCount > 0 
              ? `${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}`
              : 'All caught up!'
            }
          </p>
        </div>

        {unreadCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={markAllAsRead}
            leftIcon={<CheckCheck className="w-4 h-4" />}
          >
            Mark all as read
          </Button>
        )}
      </div>

      {notifications.length === 0 ? (
        <EmptyState
          icon={<Bell className="w-8 h-8" />}
          title="No notifications yet"
          description="You'll receive notifications about new opportunities, deadline reminders, and weekly digests."
          action={
            <Link to="/dashboard/settings">
              <Button variant="secondary">Manage Preferences</Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {notifications.map(notification => (
            <Card
              key={notification.id}
              className={classNames(
                'group cursor-pointer transition-colors hover:border-surface-600',
                !notification.isRead && 'border-l-2 border-l-primary-500'
              )}
              padding="sm"
              onClick={() => !notification.isRead && markAsRead(notification.id)}
            >
              <div className="flex items-start gap-4">
                <div className={classNames(
                  'p-2 rounded-lg flex-shrink-0',
                  notification.isRead ? 'bg-surface-700/50' : 'bg-primary-500/10'
                )}>
                  <NotificationIcon type={notification.type} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className={classNames(
                      'font-medium',
                      notification.isRead ? 'text-surface-300' : 'text-white'
                    )}>
                      {notification.title}
                    </h3>
                    {!notification.isRead && (
                      <Badge variant="primary" size="sm">New</Badge>
                    )}
                  </div>
                  <p className="text-sm text-surface-400 mt-1">
                    {notification.message}
                  </p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-xs text-surface-500">
                      {formatRelativeTime(notification.createdAt)}
                    </span>
                    {notification.articleId && (
                      <Link
                        to={`/article/${notification.articleId}`}
                        className="text-xs text-primary-400 hover:text-primary-300"
                        onClick={(e) => e.stopPropagation()}
                      >
                        View article →
                      </Link>
                    )}
                  </div>
                </div>

                {!notification.isRead && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      markAsRead(notification.id);
                    }}
                    className="p-2 rounded-lg text-surface-500 hover:text-white hover:bg-surface-700 transition-colors opacity-0 group-hover:opacity-100"
                    title="Mark as read"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}


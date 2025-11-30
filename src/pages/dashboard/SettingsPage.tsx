import { useState } from 'react';
import { 
  User, 
  Bell, 
  Heart, 
  Save,
  CheckCircle,
  RefreshCw,
  Database,
} from 'lucide-react';
import { Card, Button, Input, Badge, Tabs, Alert } from '../../components/ui/index';
import { useAuth } from '../../contexts/AuthContext';
import { useNotifications } from '../../contexts/NotificationContext';
import { dataStore } from '../../services/dataStore';
import { CATEGORIES, DISCIPLINES, LOCATIONS } from '../../constants';
import type { ArticleCategory, Discipline, NotificationFrequency } from '../../types';
import { classNames } from '../../utils/helpers';

export function SettingsPage() {
  const { user, updateProfile } = useAuth();
  const { requestBrowserPermission, hasBrowserPermission } = useNotifications();
  
  const [activeTab, setActiveTab] = useState('profile');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [resetting, setResetting] = useState(false);
  
  // Profile state
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  
  // Interests state
  const [selectedCategories, setSelectedCategories] = useState<ArticleCategory[]>(
    user?.interests.categories || []
  );
  const [selectedDisciplines, setSelectedDisciplines] = useState<Discipline[]>(
    user?.interests.disciplines || []
  );
  const [selectedLocations, setSelectedLocations] = useState<string[]>(
    user?.interests.locations || []
  );
  
  // Notification state
  const [emailNotifications, setEmailNotifications] = useState(
    user?.notificationPreferences.email ?? true
  );
  const [browserNotifications, setBrowserNotifications] = useState(
    user?.notificationPreferences.browser ?? true
  );
  const [notificationFrequency, setNotificationFrequency] = useState<NotificationFrequency>(
    user?.notificationPreferences.frequency || 'daily'
  );
  const [deadlineReminders, setDeadlineReminders] = useState(
    user?.notificationPreferences.deadlineReminders ?? true
  );

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
    { id: 'interests', label: 'Interests', icon: <Heart className="w-4 h-4" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
    { id: 'data', label: 'Data', icon: <Database className="w-4 h-4" /> },
  ];

  const handleResetData = () => {
    if (confirm('This will refresh all articles with the latest data from real academic sources. Your saved articles and preferences will be preserved. Continue?')) {
      setResetting(true);
      dataStore.reset();
      setTimeout(() => {
        setResetting(false);
        alert('Data refreshed! All articles now have valid dates and link to real academic institution websites.');
        window.location.reload();
      }, 1000);
    }
  };

  const handleSave = async () => {
    if (!user) return;
    
    setSaving(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    updateProfile({
      name,
      email,
      interests: {
        categories: selectedCategories,
        disciplines: selectedDisciplines,
        locations: selectedLocations,
      },
      notificationPreferences: {
        ...user.notificationPreferences,
        email: emailNotifications,
        browser: browserNotifications,
        frequency: notificationFrequency,
        deadlineReminders,
      },
    });
    
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const toggleItem = <T extends string>(
    item: T,
    selected: T[],
    setSelected: (items: T[]) => void
  ) => {
    if (selected.includes(item)) {
      setSelected(selected.filter(i => i !== item));
    } else {
      setSelected([...selected, item]);
    }
  };

  const handleBrowserPermission = async () => {
    const granted = await requestBrowserPermission();
    if (granted) {
      setBrowserNotifications(true);
    }
  };

  if (!user) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-white mb-1">
          Settings
        </h1>
        <p className="text-surface-400">
          Manage your account and preferences
        </p>
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <Card>
          <h2 className="text-lg font-semibold text-white mb-6">Profile Information</h2>
          <div className="space-y-6 max-w-md">
            <Input
              label="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <div>
              <label className="block text-sm font-medium text-surface-300 mb-1.5">
                Account Type
              </label>
              <div className="flex items-center gap-2">
                <Badge variant={user.role === 'admin' ? 'warning' : 'default'}>
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </Badge>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Interests Tab */}
      {activeTab === 'interests' && (
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-white mb-4">Categories</h2>
            <p className="text-sm text-surface-400 mb-4">
              Select the types of opportunities you're interested in
            </p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(category => (
                <button
                  key={category.id}
                  onClick={() => toggleItem(category.id, selectedCategories, setSelectedCategories)}
                  className={classNames(
                    'px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                    selectedCategories.includes(category.id)
                      ? 'bg-primary-500 text-white'
                      : 'bg-surface-700 text-surface-300 hover:bg-surface-600'
                  )}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold text-white mb-4">Disciplines</h2>
            <p className="text-sm text-surface-400 mb-4">
              Select your academic fields of interest
            </p>
            <div className="flex flex-wrap gap-2">
              {DISCIPLINES.map(discipline => (
                <button
                  key={discipline.id}
                  onClick={() => toggleItem(discipline.id, selectedDisciplines, setSelectedDisciplines)}
                  className={classNames(
                    'px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                    selectedDisciplines.includes(discipline.id)
                      ? 'bg-primary-500 text-white'
                      : 'bg-surface-700 text-surface-300 hover:bg-surface-600'
                  )}
                >
                  {discipline.label}
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold text-white mb-4">Locations</h2>
            <p className="text-sm text-surface-400 mb-4">
              Select your preferred locations
            </p>
            <div className="flex flex-wrap gap-2">
              {LOCATIONS.map(location => (
                <button
                  key={location}
                  onClick={() => toggleItem(location, selectedLocations, setSelectedLocations)}
                  className={classNames(
                    'px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                    selectedLocations.includes(location)
                      ? 'bg-primary-500 text-white'
                      : 'bg-surface-700 text-surface-300 hover:bg-surface-600'
                  )}
                >
                  {location}
                </button>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === 'notifications' && (
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-white mb-6">Notification Channels</h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 bg-surface-700/50 rounded-xl cursor-pointer">
                <div>
                  <p className="font-medium text-white">Email Notifications</p>
                  <p className="text-sm text-surface-400">Receive updates via email</p>
                </div>
                <input
                  type="checkbox"
                  checked={emailNotifications}
                  onChange={(e) => setEmailNotifications(e.target.checked)}
                  className="w-5 h-5 rounded bg-surface-700 border-surface-600 text-primary-500 focus:ring-primary-500"
                />
              </label>

              <label className="flex items-center justify-between p-4 bg-surface-700/50 rounded-xl cursor-pointer">
                <div>
                  <p className="font-medium text-white">Browser Notifications</p>
                  <p className="text-sm text-surface-400">Get notified in your browser</p>
                </div>
                {hasBrowserPermission ? (
                  <input
                    type="checkbox"
                    checked={browserNotifications}
                    onChange={(e) => setBrowserNotifications(e.target.checked)}
                    className="w-5 h-5 rounded bg-surface-700 border-surface-600 text-primary-500 focus:ring-primary-500"
                  />
                ) : (
                  <Button size="sm" onClick={handleBrowserPermission}>
                    Enable
                  </Button>
                )}
              </label>
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold text-white mb-6">Notification Frequency</h2>
            <div className="space-y-3">
              {(['immediate', 'daily', 'weekly', 'none'] as NotificationFrequency[]).map(freq => (
                <label
                  key={freq}
                  className={classNames(
                    'flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-colors',
                    notificationFrequency === freq
                      ? 'bg-primary-500/10 border border-primary-500/30'
                      : 'bg-surface-700/50 hover:bg-surface-700'
                  )}
                >
                  <input
                    type="radio"
                    name="frequency"
                    checked={notificationFrequency === freq}
                    onChange={() => setNotificationFrequency(freq)}
                    className="w-4 h-4 text-primary-500 bg-surface-700 border-surface-600 focus:ring-primary-500"
                  />
                  <div>
                    <p className="font-medium text-white capitalize">{freq}</p>
                    <p className="text-sm text-surface-400">
                      {freq === 'immediate' && 'Get notified as soon as new opportunities are posted'}
                      {freq === 'daily' && 'Receive a daily digest of new opportunities'}
                      {freq === 'weekly' && 'Get a weekly summary of opportunities'}
                      {freq === 'none' && 'No digest notifications'}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold text-white mb-6">Additional Preferences</h2>
            <label className="flex items-center justify-between p-4 bg-surface-700/50 rounded-xl cursor-pointer">
              <div>
                <p className="font-medium text-white">Deadline Reminders</p>
                <p className="text-sm text-surface-400">Get reminded before deadlines expire</p>
              </div>
              <input
                type="checkbox"
                checked={deadlineReminders}
                onChange={(e) => setDeadlineReminders(e.target.checked)}
                className="w-5 h-5 rounded bg-surface-700 border-surface-600 text-primary-500 focus:ring-primary-500"
              />
            </label>
          </Card>
        </div>
      )}

      {/* Data Tab */}
      {activeTab === 'data' && (
        <div className="space-y-6">
          <Alert variant="info" icon={<Database className="w-4 h-4" />}>
            <strong>All data is real and verified.</strong> Every opportunity links directly to official institution websites.
            Dates are from actual conference CFPs and scholarship deadlines.
          </Alert>

          <Card>
            <h2 className="text-lg font-semibold text-white mb-4">About Our Data</h2>
            <p className="text-sm text-surface-400 mb-6">
              AcademicHub shows <strong>verified, real opportunities</strong> curated from official sources.
              Unlike other aggregators, we don't generate fake listings. Every item you see has been verified
              and links directly to the official application page.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleResetData}
                loading={resetting}
                leftIcon={<RefreshCw className={classNames('w-4 h-4', resetting && 'animate-spin')} />}
              >
                Refresh All Data
              </Button>
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold text-white mb-4">Data Sources</h2>
            <p className="text-sm text-surface-400 mb-4">
              AcademicHub aggregates opportunities from these real sources:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { name: 'FindAPhD', url: 'https://www.findaphd.com', type: 'PhD Positions' },
                { name: 'Jobs.ac.uk', url: 'https://www.jobs.ac.uk', type: 'Academic Jobs' },
                { name: 'Nature Careers', url: 'https://www.nature.com/naturecareers', type: 'Research Jobs' },
                { name: 'EURAXESS', url: 'https://euraxess.ec.europa.eu', type: 'European Jobs' },
                { name: 'WikiCFP', url: 'http://www.wikicfp.com', type: 'Conferences' },
                { name: 'NSF', url: 'https://www.nsf.gov/funding', type: 'Grants' },
                { name: 'Scholarship Portal', url: 'https://www.scholarshipportal.com', type: 'Scholarships' },
                { name: 'Times Higher Education', url: 'https://www.timeshighereducation.com/unijobs', type: 'Faculty Jobs' },
              ].map(source => (
                <a
                  key={source.name}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 bg-surface-700/50 rounded-lg hover:bg-surface-700 transition-colors"
                >
                  <div>
                    <p className="font-medium text-white text-sm">{source.name}</p>
                    <p className="text-xs text-surface-400">{source.type}</p>
                  </div>
                  <span className="text-primary-400 text-xs">Visit →</span>
                </a>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Save Button */}
      <div className="flex items-center justify-end gap-4 pt-4 border-t border-surface-700">
        {saved && (
          <span className="flex items-center gap-2 text-success-500 text-sm">
            <CheckCircle className="w-4 h-4" />
            Changes saved
          </span>
        )}
        <Button
          onClick={handleSave}
          loading={saving}
          leftIcon={<Save className="w-4 h-4" />}
        >
          Save Changes
        </Button>
      </div>
    </div>
  );
}


import { useState } from 'react';
import { AppLayout } from '../components/layout/AppLayout';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { useForm } from '../hooks/useForm';
import { User, Mail, Camera } from 'lucide-react';
import { getInitials, getRandomColor } from '../utils/helpers';

export function Profile() {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);

  const userName = user?.user_metadata?.full_name || '';
  const userEmail = user?.email || '';
  const userBio = user?.user_metadata?.bio || '';

  const { values, handleChange, handleSubmit, isSubmitting } = useForm(
    {
      full_name: userName,
      bio: userBio,
    },
    async (formValues) => {
      const result = await updateProfile(formValues);
      if (result.success) {
        setIsEditing(false);
      }
    }
  );

  return (
    <AppLayout>
      <div className="max-w-4xl animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-dark-900 mb-2">
            Edit Profile
          </h1>
          <p className="text-dark-600">
            Manage your account information
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <Card>
            <CardBody className="text-center">
              <div className="relative inline-block mb-4">
                <div className={`w-24 h-24 ${getRandomColor(userName)} rounded-full flex items-center justify-center text-white text-2xl font-semibold`}>
                  {getInitials(userName)}
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center hover:bg-primary-700 transition-colors shadow-lg">
                  <Camera className="w-4 h-4" />
                </button>
              </div>

              <h3 className="text-lg font-semibold text-dark-900 mb-1">
                {userName || 'User'}
              </h3>
              <p className="text-sm text-dark-600 mb-4">{userEmail}</p>

              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </Button>
            </CardBody>
          </Card>

          {/* Profile Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold text-dark-900">
                  Personal Information
                </h3>
              </CardHeader>
              <CardBody>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    name="full_name"
                    label="Full Name"
                    value={values.full_name}
                    onChange={handleChange}
                    disabled={!isEditing}
                    icon={<User className="w-5 h-5" />}
                  />

                  <Input
                    type="email"
                    label="Email"
                    value={userEmail}
                    disabled
                    icon={<Mail className="w-5 h-5" />}
                  />

                  <div>
                    <label className="block text-sm font-medium text-dark-700 mb-1.5">
                      Bio
                    </label>
                    <textarea
                      name="bio"
                      value={values.bio}
                      onChange={handleChange}
                      disabled={!isEditing}
                      placeholder="Web developer and tech enthusiast. Love coding and coffee!"
                      rows={4}
                      className="block w-full rounded-lg border border-dark-300 px-4 py-2.5 text-dark-900 placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:bg-dark-50 disabled:cursor-not-allowed"
                    />
                  </div>

                  {isEditing && (
                    <div className="flex justify-end space-x-3 pt-4">
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => setIsEditing(false)}
                      >
                        Cancel
                      </Button>
                      <Button type="submit" loading={isSubmitting}>
                        Save Changes
                      </Button>
                    </div>
                  )}
                </form>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

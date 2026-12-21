import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  FileText,
  Camera,
  Save,
  Check,
  Crown,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [saved, setSaved] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    bio: user?.bio || "",
    phone: user?.phone || "",
    location: user?.location || "",
    website: user?.website || "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    updateProfile({
      ...formData,
      avatar: formData.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const fields = [
    { key: "name", label: "Full Name", icon: User, placeholder: "John Doe" },
    { key: "email", label: "Email Address", icon: Mail, placeholder: "john@example.com" },
    { key: "phone", label: "Phone Number", icon: Phone, placeholder: "+1 (555) 123-4567" },
    { key: "location", label: "Location", icon: MapPin, placeholder: "San Francisco, CA" },
    { key: "website", label: "Website", icon: Globe, placeholder: "https://johndoe.dev" },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
      >
        {/* Cover */}
        <div className="h-32 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 relative">
          <div className="absolute inset-0 bg-black/10" />
          {user?.plan === "professional" && (
            <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-yellow-500/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full">
              <Crown className="w-3.5 h-3.5" />
              Professional
            </div>
          )}
        </div>

        {/* Avatar */}
        <div className="px-6 pb-6 -mt-12 relative">
          <div className="relative inline-block">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-2xl font-bold border-4 border-white dark:border-gray-800 shadow-lg">
              {user?.avatar || "JD"}
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-indigo-600 transition-colors">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <div className="mt-4">
            <h2 className="text-xl font-bold">{user?.name}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
            {user?.bio && (
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{user.bio}</p>
            )}
            <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
              {user?.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {user.location}
                </span>
              )}
              {user?.website && (
                <span className="flex items-center gap-1">
                  <Globe className="w-3 h-3" /> {user.website}
                </span>
              )}
              <span className="flex items-center gap-1">
                <FileText className="w-3 h-3" /> Joined {user?.joinedDate}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Edit Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700"
      >
        <h3 className="text-lg font-semibold mb-6">Personal Details</h3>

        <div className="space-y-5">
          {fields.map((field, index) => {
            const Icon = field.icon;
            return (
              <motion.div
                key={field.key}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
              >
                <label className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1.5 block">
                  {field.label}
                </label>
                <div className="relative">
                  <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type={field.key === "email" ? "email" : "text"}
                    value={formData[field.key as keyof typeof formData]}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full pl-10 pr-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl border-none outline-none text-sm focus:ring-2 focus:ring-indigo-500 transition-all"
                  />
                </div>
              </motion.div>
            );
          })}

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <label className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1.5 block">
              Bio
            </label>
            <textarea
              value={formData.bio}
              onChange={(e) => handleChange("bio", e.target.value)}
              placeholder="Tell us about yourself..."
              rows={3}
              className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl border-none outline-none text-sm focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
            />
          </motion.div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end mt-6">
          <button
            onClick={handleSave}
            className={`px-6 py-3 rounded-xl font-medium text-sm flex items-center gap-2 transition-all ${
              saved
                ? "bg-emerald-500 text-white"
                : "bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:shadow-lg hover:shadow-indigo-500/25"
            }`}
          >
            {saved ? (
              <>
                <Check className="w-4 h-4" />
                Saved!
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Mail, ShieldCheck, User, Image as ImageIcon, Edit2, Check, X } from "lucide-react";
import { toast } from "sonner";
import type { SafeUser } from "@/lib/auth";

interface ProfileCardProps {
  user: SafeUser;
}

export default function ProfileCard({ user }: ProfileCardProps) {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [avatar, setAvatar] = useState(user.avatar || "");
  const [isLoading, setIsLoading] = useState(false);

  const initials = (name || user.name)
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const joined = new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
  }).format(new Date(user.createdAt));

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await fetch("/api/profile/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, avatar }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        toast.error(data.message || "Failed to update profile");
        return;
      }

      toast.success("Profile updated in MongoDB successfully!");
      setIsEditing(false);
      router.refresh();
    } catch {
      toast.error("Network error updating profile.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-card overflow-hidden">
      <div className="h-24 bg-gradient-to-r from-indigo-600 to-purple-600" />
      <div className="px-6 pb-6">
        <div className="-mt-10 flex items-end justify-between">
          {avatar ? (
            <img
              src={avatar}
              alt={user.name}
              className="h-20 w-20 rounded-2xl border-4 border-white dark:border-slate-900 object-cover shadow-lg"
              onError={() => setAvatar("")}
            />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white dark:border-slate-900 bg-gradient-to-br from-indigo-500 to-purple-500 text-2xl font-bold text-white shadow-lg">
              {initials}
            </div>
          )}

          <div className="flex items-center gap-2">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/70 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Edit2 className="h-3.5 w-3.5" />
                Edit Profile
              </button>
            ) : (
              <button
                onClick={() => setIsEditing(false)}
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/70 px-3 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="h-3.5 w-3.5" />
                Cancel
              </button>
            )}
          </div>
        </div>

        {!isEditing ? (
          <>
            <h2 className="mt-4 text-xl font-bold text-slate-800 dark:text-slate-100">
              {user.name}
            </h2>
            <span className="mt-1 inline-block rounded-full bg-indigo-100 dark:bg-indigo-950 px-2.5 py-0.5 text-xs font-medium capitalize text-indigo-600 dark:text-indigo-300">
              {user.role.toLowerCase()}
            </span>
          </>
        ) : (
          <form onSubmit={handleSave} className="mt-4 space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 pl-9 pr-3 py-2 text-xs text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Avatar Image URL (Optional)
              </label>
              <div className="relative">
                <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="url"
                  placeholder="https://example.com/avatar.jpg"
                  value={avatar}
                  onChange={(e) => setAvatar(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 pl-9 pr-3 py-2 text-xs text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-2 text-xs font-semibold text-white shadow-md hover:brightness-110 disabled:opacity-60"
            >
              <Check className="h-3.5 w-3.5" />
              {isLoading ? "Saving to MongoDB..." : "Save Changes"}
            </button>
          </form>
        )}

        <div className="mt-5 space-y-3 border-t border-slate-200/60 dark:border-slate-700/60 pt-5">
          <div className="flex items-center gap-3 text-sm">
            <Mail className="h-4 w-4 text-slate-400" />
            <span className="text-slate-600 dark:text-slate-300">
              {user.email}
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Calendar className="h-4 w-4 text-slate-400" />
            <span className="text-slate-600 dark:text-slate-300">
              Joined {joined}
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <ShieldCheck className="h-4 w-4 text-slate-400" />
            <span className="text-slate-600 dark:text-slate-300">
              Password protected with bcrypt
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import { useSession, updateUser } from "../lib/auth-client";
import { toast } from "sonner";
import { Loader2, Edit2, Save, X, Upload, User, Mail, FileText } from "lucide-react";
import AnimatedBackground from "../components/common/AnimatedBackground";

const API_BASE = import.meta.env.VITE_BACKEND_URL || "http://localhost:9008";

export default function Profile() {
    const { data: session, isPending: sessionLoading } = useSession();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState({ name: "", bio: "" });
    const [uploading, setUploading] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState("");
    const [validationErrors, setValidationErrors] = useState({});

    // Fetch profile data
    useEffect(() => {
        if (session) {
            fetchProfile();
        }
    }, [session]);

    // Cleanup blob URLs on unmount
    useEffect(() => {
        return () => {
            if (previewUrl && previewUrl.startsWith('blob:')) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl]);

    const fetchProfile = async () => {
        try {
            const response = await fetch(`${API_BASE}/api/profile`, {
                credentials: "include",
            });
            if (!response.ok) throw new Error("Failed to fetch profile");
            const data = await response.json();
            console.log("Profile data:", data);
            if (data.success) {
                setProfile(data.profile);
                setFormData({
                    name: data.profile.name || "",
                    bio: data.profile.bio || "",
                });
                if (data.profile.image) {
                    const imageUrl = `${API_BASE}${data.profile.image}`;
                    console.log("Setting previewUrl to:", imageUrl);
                    setPreviewUrl(imageUrl);
                } else {
                    console.log("No image in profile data");
                }
            } else {
                throw new Error(data.message);
            }
        } catch (error) {
            toast.error("Could not load profile: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleEditToggle = () => {
        if (editing) {
            // Cancel editing
            setFormData({
                name: profile?.name || "",
                bio: profile?.bio || "",
            });
        }
        setEditing(!editing);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        // Validate length
        let error = "";
        if (name === "name" && value.length > 50) {
            error = "Name must be 50 characters or less";
        } else if (name === "bio" && value.length > 500) {
            error = "Bio must be 500 characters or less";
        }
        setValidationErrors((prev) => ({ ...prev, [name]: error }));
    };

    const handleSave = async () => {
        // Frontend validation
        const errors = {};
        if (formData.name.length > 50) {
            errors.name = "Name must be 50 characters or less";
        }
        if (formData.bio.length > 500) {
            errors.bio = "Bio must be 500 characters or less";
        }
        if (Object.keys(errors).length > 0) {
            setValidationErrors(errors);
            toast.error("Please fix validation errors before saving");
            return;
        }

        try {
            const response = await fetch(`${API_BASE}/api/profile`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify(formData),
            });
            const data = await response.json();
            if (data.success) {
                setProfile(data.profile);
                setEditing(false);
                setValidationErrors({});
                toast.success("Profile updated successfully");
                
                // Sync session
                if (formData.name && formData.name !== session?.user?.name) {
                    try {
                        await updateUser({ name: formData.name });
                    } catch (sessionErr) {
                        console.error("Failed to sync session with new name:", sessionErr);
                    }
                }
            } else {
                throw new Error(data.message);
            }
        } catch (error) {
            toast.error("Failed to update profile: " + error.message);
        }
    };

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            toast.error("Please select an image file");
            return;
        }
        // Revoke previous blob URL if exists
        if (previewUrl && previewUrl.startsWith('blob:')) {
            URL.revokeObjectURL(previewUrl);
        }
        setSelectedFile(file);
        const url = URL.createObjectURL(file);
        console.log("Created blob URL for local preview:", url);
        setPreviewUrl(url);
    };

    const handleUpload = async () => {
        if (!selectedFile) {
            toast.error("Please select a file first");
            return;
        }
        const formData = new FormData();
        formData.append("profilePicture", selectedFile);
        setUploading(true);
        try {
            const response = await fetch(`${API_BASE}/api/profile/picture`, {
                method: "POST",
                credentials: "include",
                body: formData,
            });
            const data = await response.json();
            console.log("Upload response:", data);
            if (data.success) {
                toast.success("Profile picture uploaded successfully");
                setProfile(data.profile);
                setSelectedFile(null);
                // Update preview with new image URL
                if (data.profile.image) {
                    const newImageUrl = `${API_BASE}${data.profile.image}`;
                    console.log("New image URL after upload:", newImageUrl);
                    setPreviewUrl(newImageUrl);
                    
                    // Sync session
                    try {
                        await updateUser({ image: data.profile.image });
                    } catch (sessionErr) {
                        console.error("Failed to sync session with new image:", sessionErr);
                    }
                }
            } else {
                throw new Error(data.message);
            }
        } catch (error) {
            toast.error("Upload failed: " + error.message);
        } finally {
            setUploading(false);
        }
    };

    if (sessionLoading || loading) {
        return (
            <div className="flex justify-center items-center min-h-[70vh]">
                <Loader2 className="animate-spin h-10 w-10 text-blue-600" />
            </div>
        );
    }

    if (!session) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-3xl font-bold mb-4">Please log in to view your profile</h1>
                <p className="text-gray-600">You need to be authenticated to access this page.</p>
            </div>
        );
    }

    return (
        <div className="relative min-h-screen overflow-hidden">
            {/* Background fixed with absolute positioning */}
            <div className="absolute inset-0 z-0">
                <AnimatedBackground />
            </div>
            
            {/* Content gap fixed with pt-12 (padding-top) instead of negative margin */}
            <div className="container mx-auto px-4 pt-12 pb-8 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <h1 className="text-4xl font-bold mb-8 text-center text-white">Your Profile</h1>

                    {/* Top Profile Header */}
                    <div className="bg-white rounded-2xl shadow-xl p-6 mb-6 border border-gray-100">
                        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                            {/* Profile Picture */}
                            <div className="relative w-48 h-48 rounded-full overflow-hidden border-6 border-blue-100 shadow-lg">
                                {previewUrl ? (
                                    <img
                                        src={previewUrl}
                                        alt="Profile"
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            console.error("Image failed to load:", previewUrl, e);
                                            e.target.style.border = "2px solid red";
                                        }}
                                        onLoad={() => console.log("Image loaded successfully:", previewUrl)}
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center">
                                        <User className="h-32 w-32 text-gray-400" />
                                    </div>
                                )}
                            </div>

                            {/* Profile Info */}
                            <div className="flex-1 text-center md:text-left">
                                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                                    <div>
                                        <h2 className="text-3xl font-bold text-gray-900">{profile?.name}</h2>
                                        <p className="text-gray-600 flex items-center justify-center md:justify-start gap-2 mt-2 text-lg">
                                            <Mail className="h-5 w-5" />
                                            {profile?.email}
                                        </p>
                                    </div>
                                    <button
                                        onClick={handleEditToggle}
                                        className="mt-4 md:mt-0 flex items-center justify-center gap-2 px-5 py-2.5 border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-all shadow-sm hover:shadow"
                                    >
                                        {editing ? (
                                            <>
                                                <X className="h-4 w-4" />
                                                Cancel
                                            </>
                                        ) : (
                                            <>
                                                <Edit2 className="h-4 w-4" />
                                                Edit Profile
                                            </>
                                        )}
                                    </button>
                                </div>

                                <div className="mb-6">
                                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Bio</h3>
                                    <p className="text-gray-700 text-lg whitespace-pre-line bg-gray-50 p-4 rounded-xl text-left">
                                        {profile?.bio || "No bio provided."}
                                    </p>
                                </div>

                                {/* Upload Section */}
                                <div className="bg-blue-50 p-5 rounded-xl text-left">
                                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Update Profile Picture</h3>
                                    <div className="flex flex-col sm:flex-row gap-4 items-center">
                                        <div className="flex-1 w-full">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleFileSelect}
                                                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-5 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200 transition-colors"
                                            />
                                            <p className="text-xs text-gray-500 mt-2">
                                                Max 5 MB. JPG, PNG, GIF, WebP allowed.
                                            </p>
                                        </div>
                                        <button
                                            onClick={handleUpload}
                                            disabled={uploading || !selectedFile}
                                            className="group relative w-full sm:w-auto flex items-center justify-center gap-2 py-2.5 px-6 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
                                        >
                                            {uploading ? (
                                                <Loader2 className="animate-spin h-5 w-5" />
                                            ) : (
                                                <Upload className="h-5 w-5" />
                                            )}
                                            {uploading ? "Uploading..." : "Upload Picture"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Edit Form Section */}
                    {editing && (
                        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-100">
                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <FileText className="h-7 w-7 text-blue-600" />
                                Edit Profile Details
                            </h3>
                            <div className="space-y-6">
                                <div>
                                    <div className="flex justify-between items-center mb-2">
                                        <label className="block text-sm font-medium text-gray-700">
                                            Full Name
                                        </label>
                                        <span className={`text-xs ${formData.name.length > 50 ? 'text-red-600' : 'text-gray-500'}`}>
                                            {formData.name.length}/50
                                        </span>
                                    </div>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        maxLength={50}
                                        className={`appearance-none relative block w-full px-4 py-3 border ${validationErrors.name ? 'border-red-500' : 'border-gray-300'} placeholder-gray-500 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm transition-all`}
                                        placeholder="Enter your name (max 50 characters)"
                                    />
                                    {validationErrors.name && (
                                        <p className="mt-1 text-sm text-red-600">{validationErrors.name}</p>
                                    )}
                                </div>

                                <div>
                                    <div className="flex justify-between items-center mb-2">
                                        <label className="block text-sm font-medium text-gray-700">
                                            Bio
                                        </label>
                                        <span className={`text-xs ${formData.bio.length > 500 ? 'text-red-600' : 'text-gray-500'}`}>
                                            {formData.bio.length}/500
                                        </span>
                                    </div>
                                    <textarea
                                        name="bio"
                                        value={formData.bio}
                                        onChange={handleInputChange}
                                        maxLength={500}
                                        rows="5"
                                        className={`appearance-none relative block w-full px-4 py-3 border ${validationErrors.bio ? 'border-red-500' : 'border-gray-300'} placeholder-gray-500 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm transition-all`}
                                        placeholder="Tell us a bit about yourself... (max 500 characters)"
                                    />
                                    {validationErrors.bio && (
                                        <p className="mt-1 text-sm text-red-600">{validationErrors.bio}</p>
                                    )}
                                </div>

                                <div className="pt-4">
                                    <button
                                        onClick={handleSave}
                                        className="group relative w-full flex items-center justify-center gap-2 py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
                                    >
                                        <Save className="h-5 w-5" />
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Account Information */}
                    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                        <h4 className="text-2xl font-bold mb-6">Account Information</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-xl">
                                <p className="text-sm text-gray-600 mb-1">Member Since</p>
                                <p className="text-2xl font-bold text-gray-900">
                                    {profile?.createdAt
                                        ? new Date(profile.createdAt).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })
                                        : "N/A"}
                                </p>
                            </div>
                            <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-xl">
                                <p className="text-sm text-gray-600 mb-1">Last Updated</p>
                                <p className="text-2xl font-bold text-gray-900">
                                    {profile?.updatedAt
                                        ? new Date(profile.updatedAt).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })
                                        : "N/A"}
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 pt-6 border-t border-gray-200">
                            <p className="text-gray-600 text-sm">
                                Your profile is visible to other users on the platform. Keep your information up to date.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
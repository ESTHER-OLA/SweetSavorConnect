"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  Plus,
  Edit,
  Trash2,
  Calendar,
  Users,
  MapPin,
  Video,
  ImageIcon,
  X,
} from "lucide-react";
import Image from "next/image";
import DeleteConfirmModal from "@/components/deleteConfirmation";

interface PastEvent {
  _id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  images: string[];
  coverImage: string; // ✅ FIXED (not array)
  videos: {
    title: string;
    url: string;
    description: string;
  }[];
  activities: string[];
  impact: string;
  attendees: {
    name: string;
    email: string;
    phone: string;
    organization: string;
    _id?: string;
  }[];
  attendeeCount: number;
  highlights: string[];
  category: string;
}

const GET_PASTEVENTS = process.env.NEXT_PUBLIC_GET_PASTEVENTS_ENDPOINT;
const POST_PASTEVENTS = process.env.NEXT_PUBLIC_POST_PASTEVENTS_ENDPOINT;
const PUT_PASTEVENTS = process.env.NEXT_PUBLIC_PUT_PASTEVENTS_ENDPOINT;
const DELETE_PASTEVENTS = process.env.NEXT_PUBLIC_DELETE_PASTEVENTS_ENDPOINT;

export default function AdminPastEvents() {
  const [pastEvents, setPastEvents] = useState<PastEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<PastEvent | null>(null);
  const router = useRouter();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    category: "",
    impact: "",
    attendees: "",
    activities: "",
    highlights: "",
    images: [] as File[],
    coverImage: null as File | null, // ✅ ADD THIS
    videos: [{ title: "", url: "", description: "" }],
  });

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/admin/login");
      return;
    }
    fetchPastEvents();
  }, [router]);

  const fetchPastEvents = async () => {
    try {
      const response = await fetch(`${GET_PASTEVENTS}`);
      if (response.ok) {
        const data = await response.json();
        setPastEvents(data);
      }
    } catch (error) {
      console.error("Error fetching past events:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("adminToken");
    const formDataToSend = new FormData();

    // Add basic fields
    formDataToSend.append("title", formData.title);
    formDataToSend.append("description", formData.description);
    formDataToSend.append("date", formData.date);
    formDataToSend.append("location", formData.location);
    formDataToSend.append("category", formData.category);
    formDataToSend.append("impact", formData.impact);
    const attendeeCount = Number(formData.attendees) || 0;
    formDataToSend.append("attendees", attendeeCount.toString());
    formDataToSend.append("activities", formData.activities);
    formDataToSend.append("highlights", formData.highlights);

    // Add videos as JSON string
    const validVideos = formData.videos.filter((v) => v.title && v.url);
    formDataToSend.append("videos", JSON.stringify(validVideos));

    // Add images
    formData.images.forEach((image) => {
      formDataToSend.append("images", image);
    });

    if (formData.coverImage) {
      formDataToSend.append("coverImage", formData.coverImage);
    }

    if (editingEvent) {
      formDataToSend.append("keepExistingImages", "true");
    }

    try {
      const url = editingEvent
        ? `${PUT_PASTEVENTS}/${editingEvent._id}`
        : POST_PASTEVENTS;

      const response = await fetch(url as string, {
        method: editingEvent ? "PUT" : "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formDataToSend,
      });

      if (response.ok) {
        toast.success(
          `Past event ${editingEvent ? "updated" : "created"} successfully`,
        );
        setIsDialogOpen(false);
        resetForm();
        fetchPastEvents();
      } else {
        const data = await response.json();
        toast.error(data.message || "Operation failed");
      }
    } catch (error) {
      console.error(error);
      toast("Network error. Please try again.");
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    const token = localStorage.getItem("adminToken");
    setIsDeleting(true);

    try {
      const response = await fetch(`${DELETE_PASTEVENTS}/${deleteId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        toast.success("Past event deleted successfully");
        fetchPastEvents();
      } else {
        toast.error("Failed to delete past event");
      }
    } catch (error) {
      console.error(error);
      toast.error("Network error. Please try again.");
    } finally {
      setIsDeleting(false);
      setDeleteId(null);
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      date: "",
      location: "",
      category: "",
      impact: "",
      attendees: "",
      activities: "",
      highlights: "",
      images: [],
      coverImage: null, // ✅ FIX HERE
      videos: [{ title: "", url: "", description: "" }],
    });
    setEditingEvent(null);
  };

  const openEditDialog = (event: PastEvent) => {
    setFormData({
      title: event.title,
      description: event.description,
      date: event.date.split("T")[0],
      location: event.location,
      category: event.category,
      impact: event.impact,
      attendees: event.attendees.length.toString(),
      activities: event.activities.join(", "),
      highlights: event.highlights.join(", "),
      images: [],
      coverImage: null, // ✅ reset (user can replace)
      videos:
        event.videos.length > 0
          ? event.videos
          : [{ title: "", url: "", description: "" }],
    });

    setEditingEvent(event);
    setIsDialogOpen(true);
  };

  const addVideoField = () => {
    setFormData({
      ...formData,
      videos: [...formData.videos, { title: "", url: "", description: "" }],
    });
  };

  const removeVideoField = (index: number) => {
    const newVideos = formData.videos.filter((_, i) => i !== index);
    setFormData({ ...formData, videos: newVideos });
  };

  const updateVideo = (index: number, field: string, value: string) => {
    const newVideos = [...formData.videos];
    newVideos[index] = { ...newVideos[index], [field]: value };
    setFormData({ ...formData, videos: newVideos });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b flex flex-row justify-between p-6">
        <h1 className="text-lg text-ssc-purple">View all Past Event</h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-ssc-purple" onClick={resetForm}>
              <Plus className="h-4 w-4 mr-2" />
              Add Past Event
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingEvent ? "Edit Past Event" : "Add New Past Event"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Event Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    required
                    placeholder="Enter event title"
                  />
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) =>
                      setFormData({ ...formData, category: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Summit">Summit</SelectItem>
                      <SelectItem value="Training">Training</SelectItem>
                      <SelectItem value="Workshop">Workshop</SelectItem>
                      <SelectItem value="Outreach">Outreach</SelectItem>
                      <SelectItem value="Conference">Conference</SelectItem>
                      <SelectItem value="Seminar">Seminar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: e.target.value,
                    })
                  }
                  required
                  placeholder="Enter event description"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="date">Event Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    required
                    placeholder="Event location"
                  />
                </div>
                <div>
                  <Label htmlFor="attendees">Number of Attendees</Label>
                  <Input
                    id="attendees"
                    type="number"
                    value={formData.attendees}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        attendees: e.target.value,
                      })
                    }
                    placeholder="0"
                    min="0"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="activities">Activities (comma-separated)</Label>
                <Textarea
                  id="activities"
                  value={formData.activities}
                  onChange={(e) =>
                    setFormData({ ...formData, activities: e.target.value })
                  }
                  placeholder="Opening ceremony, Keynote speech, Workshop sessions..."
                  rows={2}
                />
              </div>

              <div>
                <Label htmlFor="highlights">
                  Event Highlights (comma-separated)
                </Label>
                <Textarea
                  id="highlights"
                  value={formData.highlights}
                  onChange={(e) =>
                    setFormData({ ...formData, highlights: e.target.value })
                  }
                  placeholder="Key achievements, memorable moments..."
                  rows={2}
                />
              </div>

              <div>
                <Label htmlFor="impact">Impact & Outcomes</Label>
                <Textarea
                  id="impact"
                  value={formData.impact}
                  onChange={(e) =>
                    setFormData({ ...formData, impact: e.target.value })
                  }
                  placeholder="Describe the impact and outcomes of this event"
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="images">Event Images</Label>
                <Input
                  id="images"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      images: Array.from(e.target.files || []),
                    })
                  }
                />
                <p className="text-sm text-gray-500 mt-1">
                  Select multiple images from the event
                </p>
              </div>

              <div>
                <Label htmlFor="images">Event Cover Image</Label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      coverImage: e.target.files?.[0] || null,
                    })
                  }
                />
                <p className="text-sm text-gray-500 mt-1">
                  Select event cover image for the event
                </p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <Label>Event Videos</Label>
                  <Button
                    type="button"
                    onClick={addVideoField}
                    size="sm"
                    variant="outline"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add Video
                  </Button>
                </div>
                {formData.videos.map((video, index) => (
                  <div
                    key={index}
                    className="border rounded-lg p-4 mb-4 space-y-3"
                  >
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">Video {index + 1}</h4>
                      {formData.videos.length > 1 && (
                        <Button
                          type="button"
                          onClick={() => removeVideoField(index)}
                          size="sm"
                          variant="destructive"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label>Video Title</Label>
                        <Input
                          value={video.title}
                          onChange={(e) =>
                            updateVideo(index, "title", e.target.value)
                          }
                          placeholder="Video title"
                        />
                      </div>
                      <div>
                        <Label>Video URL</Label>
                        <Input
                          value={video.url}
                          onChange={(e) =>
                            updateVideo(index, "url", e.target.value)
                          }
                          placeholder="YouTube, Vimeo, or direct video URL"
                        />
                      </div>
                    </div>
                    <div>
                      <Label>Video Description</Label>
                      <Input
                        value={video.description}
                        onChange={(e) =>
                          updateVideo(index, "description", e.target.value)
                        }
                        placeholder="Brief description of the video"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <Button type="submit" className="w-full">
                {editingEvent ? "Update Past Event" : "Create Past Event"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="animate-pulse">
                  <div className="h-64 bg-gray-200 rounded-t-lg"></div>
                  <CardContent className="p-6">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pastEvents.map((event) => (
                <Card
                  key={event._id}
                  className="hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-64 w-full">
                    <Image
                      src={event.images?.[0] || event.coverImage} // ✅ fallback logic
                      alt={event.title}
                      fill
                      className="object-cover rounded-t-lg"
                    />

                    {event.images?.length > 1 && (
                      <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
                        <ImageIcon className="h-3 w-3 inline mr-1" />+
                        {event.images.length - 1} more
                      </div>
                    )}

                    {event.videos.length > 0 && (
                      <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-sm">
                        <Video className="h-3 w-3 inline mr-1" />
                        {event.videos.length} video
                        {event.videos.length > 1 ? "s" : ""}
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">
                          {event.title}
                        </h3>
                        <p className="text-sm text-ssc-orange font-medium">
                          {event.category}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="h-4 w-4 mr-2" />
                        {new Date(event.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="h-4 w-4 mr-2" />
                        {event.location}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Users className="h-4 w-4 mr-2" />
                        {event.attendeeCount} attendees
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {event.description}
                    </p>

                    {event.impact && (
                      <div className="bg-ssc-purple/10 p-3 rounded-lg mb-4">
                        <h4 className="font-semibold ssc-purple text-sm mb-1">
                          Impact:
                        </h4>
                        <p className="text-sm text-gray-700 line-clamp-2">
                          {event.impact}
                        </p>
                      </div>
                    )}

                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openEditDialog(event)}
                        className="flex-1"
                      >
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => setDeleteId(event._id)}
                        className="flex-1"
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {!loading && pastEvents.length === 0 && (
            <div className="text-center py-12">
              <Calendar className="h-16 w-16 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600 mb-4">
                No past events documented yet.
              </p>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-ssc-purple" onClick={resetForm}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Past Event
                  </Button>
                </DialogTrigger>
              </Dialog>
            </div>
          )}
        </div>
      </main>
      <DeleteConfirmModal
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        loading={isDeleting}
        title="Delete Past Events"
        description="Are you sure you want to delete this Past Events? This action cannot be undone."
      />
    </div>
  );
}

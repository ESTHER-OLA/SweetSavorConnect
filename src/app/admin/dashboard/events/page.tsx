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
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import {
  Plus,
  Edit,
  Trash2,
  Calendar,
  Users,
  MapPin,
  Download,
  Mail,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DeleteConfirmModal from "@/components/deleteConfirmation";

interface Event {
  _id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  image?: string;
  category: string;
  maxAttendees: number;
  currentAttendees: number;
  status: "upcoming" | "ongoing" | "completed";
  registrationOpen: boolean;
}

const UPCOMMING_EVENTS_ENDPOINT =
  process.env.NEXT_PUBLIC_UPCOMMING_EVENTS_ENDPOINT;
const GET_EVENTS_ENDPOINT = process.env.NEXT_PUBLIC_GET_EVENTS_ENDPOINT;
const PUT_EVENTS_ENDPOINT = process.env.NEXT_PUBLIC_PUT_EVENTS_ENDPOINT;
const POST_EVENTS_ENDPOINT = process.env.NEXT_PUBLIC_POST_EVENTS_ENDPOINT;
const DELETE_EVENTS_ENDPOINT = process.env.NEXT_PUBLIC_DELETE_EVENTS_ENDPOINT;
const EXPORT_REGS_ENDPOINT =
  process.env.NEXT_PUBLIC_EXPORT_REGISTERED_DATA_ENDPOINT;

export default function AdminEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [activeTab, setActiveTab] = useState<"upcoming" | "all">("upcoming");
  const router = useRouter();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    category: "",
    maxAttendees: "100",
    status: "upcoming" as "upcoming" | "ongoing" | "completed",
    registrationOpen: true,
    image: null as File | null,
  });

  // useEffect(() => {
  //   const token = localStorage.getItem("adminToken");
  //   if (!token) {
  //     router.push("/admin/login");
  //     return;
  //   }
  // }, [router]);

  const fetchEvents = async () => {
    try {
      const url =
        activeTab === "upcoming"
          ? UPCOMMING_EVENTS_ENDPOINT
          : GET_EVENTS_ENDPOINT;

      const response = await fetch(url as string);
      if (response.ok) {
        const data = await response.json();
        setEvents(data);
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Network error. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/admin/login");
      return;
    }
  }, [router, activeTab]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("adminToken");
    const formDataToSend = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      if (value == null) return;
      if (key === "image" && value instanceof File) {
        formDataToSend.append(key, value);
      } else if (key !== "image") {
        formDataToSend.append(key, value.toString());
      }
    });

    try {
      const url = editingEvent
        ? `${PUT_EVENTS_ENDPOINT}/${editingEvent._id}`
        : POST_EVENTS_ENDPOINT;

      const response = await fetch(url as string, {
        method: editingEvent ? "PUT" : "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formDataToSend,
      });

      if (response.ok) {
        toast.success(
          `Event ${editingEvent ? "updated" : "created"} successfully`,
        );
        setIsDialogOpen(false);
        resetForm();
        fetchEvents();
      } else {
        const data = await response.json();
        toast.error(data.message || "Operation failed");
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Network error. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    const token = localStorage.getItem("adminToken");
    setIsDeleting(true);

    try {
      const response = await fetch(`${DELETE_EVENTS_ENDPOINT}/${deleteId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        toast.success("Event deleted successfully");
        fetchEvents();
      } else {
        toast.error("Failed to delete event");
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Network error. Please try again.");
      }
    } finally {
      setIsDeleting(false);
      setDeleteId(null);
      setLoading(false);
    }
  };

  const downloadRegistrations = async (eventId: string) => {
    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch(`${EXPORT_REGS_ENDPOINT}/${eventId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `event-registrations.csv`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        toast.success("Registrations downloaded successfully");
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Network error. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      date: "",
      location: "",
      category: "",
      maxAttendees: "100",
      status: "upcoming",
      registrationOpen: true,
      image: null,
    });
    setEditingEvent(null);
  };

  const openEditDialog = (event: Event) => {
    setFormData({
      title: event.title,
      description: event.description,
      date: event.date.split("T")[0],
      location: event.location,
      category: event.category,
      maxAttendees: event.maxAttendees.toString(),
      status: event.status,
      registrationOpen: event.registrationOpen,
      image: null,
    });
    setEditingEvent(event);
    setIsDialogOpen(true);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "upcoming":
        return <Badge className="bg-blue-100 text-blue-800">Upcoming</Badge>;
      case "ongoing":
        return <Badge className="bg-green-100 text-green-800">Ongoing</Badge>;
      case "completed":
        return <Badge className="bg-gray-100 text-gray-800">Completed</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b flex flex-row justify-between p-6">
        {/* Tabs */}
        <Tabs
          defaultValue="Pending"
          value={activeTab}
          onValueChange={(value) => {
            if (value === "upcoming" || value === "all") {
              setActiveTab(value);
            }
          }}
        >
          <TabsList>
            <TabsTrigger value="upcoming" className="flex items-center gap-2">
              {activeTab === "upcoming" && (
                <span className="inline-block w-3 h-3 rounded-full bg-[#e67817]"></span>
              )}
              Upcoming Events
            </TabsTrigger>
            <TabsTrigger value="all" className="flex items-center gap-2">
              {activeTab === "all" && (
                <span className="inline-block w-3 h-3 rounded-full bg-[#e67817]"></span>
              )}
              All Events
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-ssc-purple" onClick={resetForm}>
              <Plus className="h-4 w-4 mr-2" />
              Add Event
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingEvent ? "Edit Event" : "Add New Event"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6">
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
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Date & Time</Label>
                  <Input
                    id="date"
                    type="datetime-local"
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
              </div>

              <div className="grid grid-cols-2 gap-4">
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
                <div>
                  <Label htmlFor="maxAttendees">Max Attendees</Label>
                  <Input
                    id="maxAttendees"
                    type="number"
                    value={formData.maxAttendees}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        maxAttendees: e.target.value,
                      })
                    }
                    required
                    min="1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(
                      value: "upcoming" | "ongoing" | "completed",
                    ) => setFormData({ ...formData, status: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="upcoming">Upcoming</SelectItem>
                      <SelectItem value="ongoing">Ongoing</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2 pt-6">
                  <Switch
                    id="registrationOpen"
                    checked={formData.registrationOpen}
                    onCheckedChange={(checked) =>
                      setFormData({
                        ...formData,
                        registrationOpen: checked,
                      })
                    }
                  />
                  <Label htmlFor="registrationOpen">Registration Open</Label>
                </div>
              </div>

              <div>
                <Label htmlFor="image">Event Image</Label>
                <Input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      image: e.target.files?.[0] || null,
                    })
                  }
                />
              </div>

              <Button type="submit" className="w-full bg-ssc-purple">
                {editingEvent ? "Update Event" : "Create Event"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <div className="h-48 bg-gray-200 rounded-t-lg"></div>
                  <CardContent className="p-6">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <Card
                  key={event._id}
                  className="hover:shadow-lg transition-shadow"
                >
                  {event.image && (
                    <div className="relative h-48 w-full">
                      <Image
                        src={`${GET_EVENTS_ENDPOINT}?${event.image}`}
                        alt={event.title}
                        fill
                        className="object-cover rounded-t-lg"
                      />
                    </div>
                  )}
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {event.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {event.category}
                        </p>
                      </div>
                      <div className="flex flex-col items-end space-y-2">
                        {getStatusBadge(event.status)}
                        {event.registrationOpen ? (
                          <Badge className="bg-green-100 text-green-800">
                            Open
                          </Badge>
                        ) : (
                          <Badge className="bg-red-100 text-red-800">
                            Closed
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="h-4 w-4 mr-2" />
                        {new Date(event.date).toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="h-4 w-4 mr-2" />
                        {event.location}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Users className="h-4 w-4 mr-2" />
                        {event.currentAttendees}/{event.maxAttendees} registered
                      </div>
                    </div>

                    <div className="flex flex-col space-y-2">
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

                      {event.currentAttendees > 0 && (
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => downloadRegistrations(event._id)}
                            className="flex-1"
                          >
                            <Download className="h-4 w-4 mr-1" />
                            Export
                          </Button>
                          <Link
                            href={`/admin/events/${event._id}/registrations`}
                            className="flex-1"
                          >
                            <Button
                              size="sm"
                              variant="outline"
                              className="w-full"
                            >
                              <Mail className="h-4 w-4 mr-1" />
                              Email
                            </Button>
                          </Link>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {!loading && events.length === 0 && (
            <div className="text-center py-12">
              <Calendar className="h-16 w-16 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600 mb-4">
                No {activeTab === "upcoming" ? "upcoming" : ""} events found.
              </p>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-ssc-purple" onClick={resetForm}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Event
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
        title="Delete Event"
        description="Are you sure you want to delete this Event? This action cannot be undone."
      />
    </div>
  );
}

"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, MapPin, Users, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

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
}

const GET_EVENTS = process.env.NEXT_PUBLIC_GET_EVENTS_ENDPOINT;

export default function EventRegistration() {
  const params = useParams();
  const router = useRouter();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
  });

  useEffect(() => {
    if (params.id) {
      fetchEvent(params.id as string);
    }
  }, [params.id]);

  const fetchEvent = async (id: string) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_GET_EVENTS_ENDPOINT}`);
      if (response.ok) {
        const events = await response.json();
        const foundEvent = events.find((e: Event) => e._id === id);
        setEvent(foundEvent || null);
      }
    } catch (error) {
      console.error("Error fetching event:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_POST_REGISTERED_ENDPOINT}/${params.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        toast.success(
          "Success! You have been registered for the event successfully."
        );
        router.push("/events");
      } else {
        toast.error(data.message || "Error! Registration failed");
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

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-1/2 mb-4"></div>
              <div className="h-64 bg-gray-200 rounded mb-8"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-2xl font-bold mb-4">Event Not Found</h1>
            <p className="text-gray-600 mb-8">
              The event {"you're"} looking for {"doesn't"} exist.
            </p>
            <Link href="/events">
              <Button>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Events
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const isEventFull = event.currentAttendees >= event.maxAttendees;
  const isEventPast = new Date(event.date) < new Date();

  return (
    <div className="min-h-screen">
      <Header />

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/events"
              className="inline-flex items-center text-primary hover:underline mb-8"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Events
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Event Details */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">{event.title}</CardTitle>
                    <div className="text-sm text-primary font-medium">
                      {event.category}
                    </div>
                  </CardHeader>
                  <CardContent>
                    {event.image && (
                      <div className="relative h-64 w-full mb-6">
                        <Image
                          src={`${GET_EVENTS}/${event.image}`}
                          alt={event.title}
                          fill
                          className="object-cover rounded-lg"
                        />
                      </div>
                    )}

                    <p className="text-gray-700 mb-6">{event.description}</p>

                    <div className="space-y-3">
                      <div className="flex items-center text-gray-600">
                        <Calendar className="h-5 w-5 mr-3" />
                        <div>
                          <div className="font-medium">
                            {new Date(event.date).toLocaleDateString("en-US", {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </div>
                          <div className="text-sm text-gray-500">
                            {new Date(event.date).toLocaleTimeString("en-US", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center text-gray-600">
                        <MapPin className="h-5 w-5 mr-3" />
                        <span>{event.location}</span>
                      </div>

                      <div className="flex items-center text-gray-600">
                        <Users className="h-5 w-5 mr-3" />
                        <span>
                          {event.currentAttendees}/{event.maxAttendees}{" "}
                          attendees
                        </span>
                      </div>
                    </div>

                    {isEventFull && (
                      <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-red-700 font-medium">
                          This event is fully booked.
                        </p>
                      </div>
                    )}

                    {isEventPast && (
                      <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                        <p className="text-gray-700 font-medium">
                          This event has already passed.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Registration Form */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Register for Event</CardTitle>
                    <p className="text-gray-600">
                      Fill out the form below to register for this event
                    </p>
                  </CardHeader>
                  <CardContent>
                    {isEventFull || isEventPast ? (
                      <div className="text-center py-8">
                        <p className="text-gray-600 mb-4">
                          {isEventFull
                            ? "Registration is closed - event is full"
                            : "Registration is closed - event has passed"}
                        </p>
                        <Link href="/events">
                          <Button variant="outline">View Other Events</Button>
                        </Link>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            name="name"
                            type="text"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            placeholder="Enter your full name"
                          />
                        </div>

                        <div>
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            placeholder="Enter your email address"
                          />
                        </div>

                        <div>
                          <Label htmlFor="phone">Phone Number *</Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleInputChange}
                            required
                            placeholder="Enter your phone number"
                          />
                        </div>

                        <div>
                          <Label htmlFor="organization">
                            Organization (Optional)
                          </Label>
                          <Input
                            id="organization"
                            name="organization"
                            type="text"
                            value={formData.organization}
                            onChange={handleInputChange}
                            placeholder="Your organization or institution"
                          />
                        </div>

                        <Button
                          type="submit"
                          className="w-full"
                          disabled={submitting}
                        >
                          {submitting ? "Registering..." : "Register for Event"}
                        </Button>

                        <p className="text-xs text-gray-500 text-center">
                          By registering, you agree to receive event updates and
                          communications from SSC.
                        </p>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

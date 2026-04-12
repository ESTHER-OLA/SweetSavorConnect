"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  ImageIcon,
  Video,
  Play,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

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
  registrationOpen: boolean;
}

interface PastEvent {
  _id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  images: string[];
  videos: Array<{
    title: string;
    url: string;
    description: string;
  }>;
  activities: string[];
  impact: string;
  attendees: {
    name: string;
    email: string;
    phone: string;
    organization: string;
    _id?: string;
  }[];
  highlights: string[];
  category: string;
}

const GET_PASTEVENTS = process.env.NEXT_PUBLIC_GET_PASTEVENTS_ENDPOINT;
const UPCOMING_EVENTS = process.env.NEXT_PUBLIC_UPCOMMING_EVENTS_ENDPOINT;

export default function EventsPage() {
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [pastEvents, setPastEvents] = useState<PastEvent[]>([]);
  const [activeTab, setActiveTab] = useState<"upcoming" | "past">("upcoming");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUpcomingEvents();
    fetchPastEvents();
  }, []);

  const fetchUpcomingEvents = async () => {
    try {
      const response = await fetch(`${UPCOMING_EVENTS}`);
      if (response.ok) {
        const data = await response.json();
        setUpcomingEvents(data);
      }
    } catch (error) {
      console.error("Error fetching upcoming events:", error);
    }
  };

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

  const getYouTubeVideoId = (url: string) => {
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case "summit":
        return "from-purple-500 to-purple-600";
      case "training":
        return "from-blue-500 to-blue-600";
      case "outreach":
        return "from-green-500 to-green-600";
      case "workshop":
        return "from-orange-500 to-orange-600";
      case "conference":
        return "from-red-500 to-red-600";
      case "seminar":
        return "from-indigo-500 to-indigo-600";
      default:
        return "from-ssc-orange to-ssc-purple";
    }
  };

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="py-20 gradient-ssc text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Calendar className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Events</h1>
            <p className="text-xl md:text-2xl leading-relaxed opacity-90">
              Join us in our mission to impact lives and build communities
              through meaningful events
            </p>
          </div>
        </div>
      </section>

      {/* Event Navigation */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center space-x-4">
              <Button
                variant={activeTab === "upcoming" ? "default" : "outline"}
                onClick={() => setActiveTab("upcoming")}
                className={`${
                  activeTab === "upcoming"
                    ? "bg-ssc-orange hover:bg-ssc-orange/90"
                    : "border-ssc-orange text-ssc-orange hover:bg-ssc-orange/10"
                }`}
              >
                <Clock className="h-4 w-4 mr-2" />
                Upcoming Events
              </Button>
              <Button
                variant={activeTab === "past" ? "default" : "outline"}
                onClick={() => setActiveTab("past")}
                className={`${
                  activeTab === "past"
                    ? "bg-ssc-purple hover:bg-ssc-purple/90"
                    : "border-ssc-purple text-ssc-purple hover:bg-ssc-purple/10"
                }`}
              >
                <ImageIcon className="h-4 w-4 mr-2" />
                Past Events
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Events Content */}
      <section className="py-20 gradient-ssc-light">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {activeTab === "upcoming" ? (
              <>
                <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold ssc-purple mb-4">
                    Upcoming Events
                  </h2>
                  <p className="text-xl text-gray-600">
                    {"Don't"} miss out on these exciting upcoming events
                  </p>
                </div>

                {loading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3].map((i) => (
                      <Card key={i} className="animate-pulse">
                        <div className="h-48 bg-gray-200 rounded-t-lg"></div>
                        <CardHeader>
                          <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="h-4 bg-gray-200 rounded"></div>
                            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : upcomingEvents.length === 0 ? (
                  <div className="text-center py-12">
                    <Calendar className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-600 mb-4">
                      No upcoming events at the moment.
                    </p>
                    <p className="text-sm text-gray-500">
                      Check back soon for exciting new events!
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {upcomingEvents.map((event) => {
                      const categoryColor = getCategoryColor(event.category);
                      const isEventFull =
                        event.currentAttendees >= event.maxAttendees;

                      return (
                        <Card
                          key={event._id}
                          className="hover:shadow-xl transition-all duration-300 border-2 border-ssc-orange/20 bg-white/80 backdrop-blur-sm"
                        >
                          {event.image ? (
                            <div className="relative h-48 w-full">
                              <Image
                                src={`${GET_PASTEVENTS}${event.image}`}
                                alt={event.title}
                                fill
                                className="object-cover rounded-t-lg"
                              />
                            </div>
                          ) : (
                            <div
                              className={`h-48 bg-gradient-to-br ${categoryColor} flex items-center justify-center`}
                            >
                              <div className="text-center text-white">
                                <Calendar className="h-12 w-12 mx-auto mb-2 opacity-80" />
                                <div className="text-sm font-medium opacity-90">
                                  {event.category}
                                </div>
                              </div>
                            </div>
                          )}

                          <CardHeader>
                            <CardTitle className="text-xl ssc-purple">
                              {event.title}
                            </CardTitle>
                            <div className="text-sm ssc-orange font-medium">
                              {event.category}
                            </div>
                          </CardHeader>
                          <CardContent>
                            <p className="text-gray-600 mb-4 line-clamp-3">
                              {event.description}
                            </p>

                            <div className="space-y-2 mb-4">
                              <div className="flex items-center text-sm text-gray-500">
                                <Calendar className="h-4 w-4 mr-2 ssc-orange" />
                                {new Date(event.date).toLocaleDateString(
                                  "en-US",
                                  {
                                    weekday: "long",
                                    month: "long",
                                    day: "numeric",
                                  },
                                )}
                              </div>
                              <div className="flex items-center text-sm text-gray-500">
                                <MapPin className="h-4 w-4 mr-2 ssc-orange" />
                                {event.location}
                              </div>
                              <div className="flex items-center text-sm text-gray-500">
                                <Users className="h-4 w-4 mr-2 ssc-orange" />
                                {event.currentAttendees}/{event.maxAttendees}{" "}
                                registered
                              </div>
                            </div>

                            <Link href={`/events/${event._id}`}>
                              <Button
                                className="w-full bg-ssc-orange hover:bg-ssc-orange/90"
                                disabled={
                                  isEventFull || !event.registrationOpen
                                }
                              >
                                {!event.registrationOpen
                                  ? "Registration Closed"
                                  : isEventFull
                                    ? "Event Full"
                                    : "Register Now"}
                                {event.registrationOpen && !isEventFull && (
                                  <ArrowRight className="ml-2 h-4 w-4" />
                                )}
                              </Button>
                            </Link>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold ssc-purple mb-4">
                    Past Events
                  </h2>
                  <p className="text-xl text-gray-600">
                    Relive the memories and impact of our previous events
                  </p>
                </div>

                {loading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[1, 2].map((i) => (
                      <Card key={i} className="animate-pulse">
                        <div className="h-64 bg-gray-200 rounded-t-lg"></div>
                        <CardHeader>
                          <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="h-4 bg-gray-200 rounded"></div>
                            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : pastEvents.length === 0 ? (
                  <div className="text-center py-12">
                    <ImageIcon className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-600 mb-4">
                      No past events documented yet.
                    </p>
                    <p className="text-sm text-gray-500">
                      Check back soon for event highlights!
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {pastEvents.map((event) => (
                      <Card
                        key={event._id}
                        className="hover:shadow-xl transition-all duration-300 border-2 border-ssc-purple/20 bg-white/80 backdrop-blur-sm"
                      >
                        {event.images && event.images.length > 0 && (
                          <div className="relative h-64 w-full">
                            <Image
                              src={`${GET_PASTEVENTS}${event.images[0]}`}
                              alt={event.title}
                              fill
                              className="object-cover rounded-t-lg"
                            />
                            <div className="absolute inset-0 bg-black/40 rounded-t-lg"></div>

                            {/* Media indicators */}
                            <div className="absolute top-4 right-4 flex space-x-2">
                              {event.images.length > 1 && (
                                <div className="bg-black/70 text-white px-2 py-1 rounded text-sm">
                                  <ImageIcon className="h-3 w-3 inline mr-1" />
                                  {event.images.length}
                                </div>
                              )}
                              {event.videos.length > 0 && (
                                <div className="bg-red-600 text-white px-2 py-1 rounded text-sm">
                                  <Video className="h-3 w-3 inline mr-1" />
                                  {event.videos.length}
                                </div>
                              )}
                            </div>

                            {/* Event info overlay */}
                            <div className="absolute bottom-4 left-4 text-white">
                              <h3 className="text-xl font-bold mb-1">
                                {event.title}
                              </h3>
                              <div className="flex items-center text-sm opacity-90">
                                <Calendar className="h-4 w-4 mr-2" />
                                {new Date(event.date).toLocaleDateString(
                                  "en-US",
                                  {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                  },
                                )}
                              </div>
                            </div>
                          </div>
                        )}

                        <CardContent className="p-6">
                          {!event.images?.length && (
                            <div className="mb-4">
                              <h3 className="text-xl font-bold ssc-purple mb-2">
                                {event.title}
                              </h3>
                              <div className="flex items-center text-sm text-gray-500 mb-2">
                                <Calendar className="h-4 w-4 mr-2 ssc-purple" />
                                {new Date(event.date).toLocaleDateString(
                                  "en-US",
                                  {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                  },
                                )}
                              </div>
                            </div>
                          )}

                          <div className="space-y-3 mb-4">
                            <div className="flex items-center text-sm text-gray-500">
                              <MapPin className="h-4 w-4 mr-2 ssc-purple" />
                              {event.location}
                            </div>
                            <div className="flex items-center text-sm text-gray-500">
                              <Users className="h-4 w-4 mr-2 ssc-purple" />
                              {event.attendees.length} attendees
                            </div>
                          </div>

                          <p className="text-gray-600 mb-4 line-clamp-3">
                            {event.description}
                          </p>

                          {/* Videos Section */}
                          {event.videos.length > 0 && (
                            <div className="mb-4">
                              <h4 className="font-semibold ssc-purple mb-2 flex items-center">
                                <Video className="h-4 w-4 mr-2" />
                                Event Videos
                              </h4>
                              <div className="space-y-2">
                                {event.videos
                                  .slice(0, 2)
                                  .map((video, index) => {
                                    const videoId = getYouTubeVideoId(
                                      video.url,
                                    );
                                    return (
                                      <div
                                        key={index}
                                        className="flex items-center space-x-3 p-2 bg-gray-50 rounded"
                                      >
                                        {videoId && (
                                          <div className="relative w-16 h-12 bg-gray-200 rounded overflow-hidden">
                                            <Image
                                              src={`https://img.youtube.com/vi/${videoId}/mqdefault.jpg`}
                                              alt={video.title}
                                              fill
                                              className="object-cover"
                                            />
                                            <div className="absolute inset-0 flex items-center justify-center">
                                              <Play className="h-4 w-4 text-white" />
                                            </div>
                                          </div>
                                        )}
                                        <div className="flex-1">
                                          <a
                                            href={video.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm font-medium text-ssc-purple hover:underline"
                                          >
                                            {video.title}
                                          </a>
                                          {video.description && (
                                            <p className="text-xs text-gray-500 line-clamp-1">
                                              {video.description}
                                            </p>
                                          )}
                                        </div>
                                      </div>
                                    );
                                  })}
                                {event.videos.length > 2 && (
                                  <p className="text-xs text-ssc-purple">
                                    +{event.videos.length - 2} more videos
                                  </p>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Activities */}
                          {event.activities && event.activities.length > 0 && (
                            <div className="mb-4">
                              <h4 className="font-semibold ssc-orange mb-2">
                                Key Activities:
                              </h4>
                              <ul className="text-sm text-gray-600 space-y-1">
                                {event.activities
                                  .slice(0, 3)
                                  .map((activity, index) => (
                                    <li
                                      key={index}
                                      className="flex items-start"
                                    >
                                      <span className="ssc-orange mr-2">•</span>
                                      {activity}
                                    </li>
                                  ))}
                                {event.activities.length > 3 && (
                                  <li className="text-ssc-purple font-medium text-xs">
                                    +{event.activities.length - 3} more
                                    activities
                                  </li>
                                )}
                              </ul>
                            </div>
                          )}

                          {/* Impact */}
                          {event.impact && (
                            <div className="bg-ssc-purple/10 p-3 rounded-lg">
                              <h4 className="font-semibold ssc-purple mb-1 text-sm">
                                Impact & Outcomes:
                              </h4>
                              <p className="text-sm text-gray-700 line-clamp-2">
                                {event.impact}
                              </p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

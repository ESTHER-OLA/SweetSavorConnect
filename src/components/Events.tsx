"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Users, Clock, ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface Event {
  _id: string
  title: string
  description: string
  date: string
  location: string
  image?: string
  category: string
  maxAttendees: number
  currentAttendees: number
}

export default function Events() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_UPCOMMING_EVENTS_ENDPOINT}`)
      if (response.ok) {
        const data = await response.json()
        setEvents(data.slice(0, 3)) // Show only first 3 events
      }
    } catch (error) {
      console.error("Error fetching events:", error)
    } finally {
      setLoading(false)
    }
  }

  // Default events for demo
  const defaultEvents = [
    {
      _id: "1",
      title: "Annual Youth Summit 2024",
      description:
        "Join us for our biggest event of the year! A transformative gathering of young leaders from across Nigeria.",
      date: "2024-12-15T10:00:00Z",
      location: "Lagos Convention Centre, Lagos",
      category: "Summit",
      maxAttendees: 500,
      currentAttendees: 342,
      image: null,
    },
    {
      _id: "2",
      title: "Leadership Bootcamp",
      description: "Intensive 3-day leadership training program designed to unlock your leadership potential.",
      date: "2024-11-20T09:00:00Z",
      location: "Abuja Training Center",
      category: "Training",
      maxAttendees: 100,
      currentAttendees: 67,
      image: null,
    },
    {
      _id: "3",
      title: "Rural Community Outreach",
      description: "Join our team as we bring hope and practical support to rural communities in need.",
      date: "2024-11-30T08:00:00Z",
      location: "Ogun State Rural Communities",
      category: "Outreach",
      maxAttendees: 50,
      currentAttendees: 23,
      image: null,
    },
  ]

  const displayEvents = events.length > 0 ? events : defaultEvents

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case "summit":
        return "from-purple-500 to-purple-600"
      case "training":
        return "from-blue-500 to-blue-600"
      case "outreach":
        return "from-green-500 to-green-600"
      default:
        return "from-ssc-orange to-ssc-purple"
    }
  }

  const getAvailabilityStatus = (current: number, max: number) => {
    const percentage = (current / max) * 100
    if (percentage >= 90) return { status: "Almost Full", color: "text-red-600", bgColor: "bg-red-50" }
    if (percentage >= 70) return { status: "Filling Fast", color: "text-yellow-600", bgColor: "bg-yellow-50" }
    return { status: "Available", color: "text-green-600", bgColor: "bg-green-50" }
  }

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-ssc-orange/5 rounded-full translate-x-32 -translate-y-32"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-ssc-purple/5 rounded-full -translate-x-48 translate-y-48"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-ssc-orange/10 px-4 py-2 rounded-full mb-4">
              <Sparkles className="h-5 w-5 ssc-orange mr-2" />
              <span className="ssc-orange font-semibold">Upcoming Events</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold ssc-purple mb-6">
              Join Our <span className="ssc-orange">Transformative</span> Events
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Don&apos;t miss out on these life-changing opportunities to grow, connect, and make a lasting impact in your
              community.
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse border-2 border-gray-100">
                  <div className="h-48 bg-gray-200 rounded-t-lg"></div>
                  <CardHeader>
                    <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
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
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {/* {displayEvents.map((event, index) => { */}
                     {displayEvents.map((event) => {
                  const availability = getAvailabilityStatus(event.currentAttendees, event.maxAttendees)
                  const categoryColor = getCategoryColor(event.category)

                  return (
                    <Card
                      key={event._id}
                      className="group hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 hover:border-ssc-orange/30 overflow-hidden bg-white"
                    >
                      {/* Event Image or Gradient Header */}
                      <div
                        className={`relative h-48 bg-gradient-to-br ${categoryColor} flex items-center justify-center`}
                      >
                        {event.image ? (
                          <Image
                            src={`${process.env.NEXT_PUBLIC_UPCOMMING_EVENTS_ENDPOINT}${event.image}`}
                            alt={event.title}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="text-center text-white">
                            <Calendar className="h-12 w-12 mx-auto mb-2 opacity-80" />
                            <div className="text-sm font-medium opacity-90">{event.category}</div>
                          </div>
                        )}

                        {/* Availability Badge */}
                        <div
                          className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium ${availability.bgColor} ${availability.color} border`}
                        >
                          {availability.status}
                        </div>
                      </div>

                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-xl ssc-purple group-hover:ssc-orange transition-colors duration-300 line-clamp-2">
                              {event.title}
                            </CardTitle>
                            <div className="flex items-center text-sm ssc-orange font-medium mt-1">
                              <div className={`w-2 h-2 bg-gradient-to-r ${categoryColor} rounded-full mr-2`}></div>
                              {event.category}
                            </div>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent>
                        <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">{event.description}</p>

                        {/* Event Details */}
                        <div className="space-y-3 mb-6">
                          <div className="flex items-center text-sm text-gray-500">
                            <Calendar className="h-4 w-4 mr-3 ssc-orange" />
                            <div>
                              <div className="font-medium text-gray-700">
                                {new Date(event.date).toLocaleDateString("en-US", {
                                  weekday: "long",
                                  month: "long",
                                  day: "numeric",
                                })}
                              </div>
                              <div className="text-xs">
                                {new Date(event.date).toLocaleTimeString("en-US", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center text-sm text-gray-500">
                            <MapPin className="h-4 w-4 mr-3 ssc-orange" />
                            <span className="font-medium text-gray-700">{event.location}</span>
                          </div>

                          <div className="flex items-center text-sm text-gray-500">
                            <Users className="h-4 w-4 mr-3 ssc-orange" />
                            <div className="flex-1">
                              <div className="flex justify-between items-center">
                                <span className="font-medium text-gray-700">
                                  {event.currentAttendees}/{event.maxAttendees} registered
                                </span>
                                <span className="text-xs">
                                  {Math.round((event.currentAttendees / event.maxAttendees) * 100)}%
                                </span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                                <div
                                  className={`bg-gradient-to-r ${categoryColor} h-2 rounded-full transition-all duration-300`}
                                  style={{ width: `${(event.currentAttendees / event.maxAttendees) * 100}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Action Button */}
                        <Link href={`/events/${event._id}`}>
                          <Button
                            className="w-full bg-ssc-orange hover:bg-ssc-orange/90 group-hover:scale-105 transition-transform duration-300"
                            disabled={event.currentAttendees >= event.maxAttendees}
                          >
                            {event.currentAttendees >= event.maxAttendees ? (
                              <>
                                <Clock className="h-4 w-4 mr-2" />
                                Event Full
                              </>
                            ) : (
                              <>
                                Register Now
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </>
                            )}
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {/* Bottom CTA */}
              <div className="text-center">
                <div className="bg-gradient-to-r from-ssc-orange/10 to-ssc-purple/10 rounded-3xl p-8 md:p-12 border-2 border-ssc-orange/20">
                  <h3 className="text-3xl font-bold ssc-purple mb-4">Don&apos;t Miss Out!</h3>
                  <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                    These events fill up quickly. Secure your spot today and be part of a community that&apos;s making a
                    difference.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/events">
                      <Button size="lg" className="bg-ssc-orange hover:bg-ssc-orange/90 w-full sm:w-auto">
                        View All Events
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </Link>
                    <Link href="/contact">
                      <Button
                        variant="outline"
                        size="lg"
                        className="border-ssc-purple text-ssc-purple hover:bg-ssc-purple/10 w-full sm:w-auto"
                      >
                        Contact Us
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  Heart,
  Building,
  Flag,
  Quote,
  ArrowRight,
  Calendar,
} from "lucide-react";
import Link from "next/link";

const cardinals = [
  {
    title: "Annual Youth Summit",
    icon: Users,
    description:
      "A transformative yearly gathering that ignites passion for purposeful living among Christian youth across institutions.",
    highlights: [
      "500+ Youth Participants",
      "Leadership Workshops",
      "Networking Sessions",
      "Spiritual Growth",
    ],
    color: "from-blue-500 to-blue-600",
    bgGradient: "from-blue-50 to-blue-100",
    nextEvent: "Yearly Gathering",
  },
  {
    title: "Marital Therapy Program",
    icon: Heart,
    description:
      "Building a generation of godly marriages while healing broken hearts and restoring hope in relationships.",
    highlights: [
      "Couples Counseling",
      "Pre-marital Classes",
      "Relationship Workshops",
      "Family Support",
    ],
    color: "from-pink-500 to-pink-600",
    bgGradient: "from-pink-50 to-pink-100",
    nextEvent: "Monthly Sessions",
  },
  {
    title: "Rural Community Development",
    icon: Building,
    description:
      "Reaching out to rural communities with love, hope, and practical support for sustainable development.",
    highlights: [
      "Community Projects",
      "Educational Support",
      "Healthcare Initiatives",
      "Economic Empowerment",
    ],
    color: "from-green-500 to-green-600",
    bgGradient: "from-green-50 to-green-100",
    nextEvent: "Quarterly Outreach",
  },
  {
    title: "Nigeria Youth Arise Initiative",
    icon: Flag,
    description:
      "Empowering Nigerian youth with proper leadership vision and political awareness for national transformation.",
    highlights: [
      "Leadership Training",
      "Political Education",
      "Civic Engagement",
      "Youth Mobilization",
    ],
    color: "from-red-500 to-red-600",
    bgGradient: "from-red-50 to-red-100",
    nextEvent: "Election Periods",
  },
  {
    title: "Motivational Quotes for Today",
    icon: Quote,
    description:
      "Daily inspiration to motivate everyone into a life of success and fulfillment through powerful, life-changing quotes.",
    highlights: [
      "Daily Quotes",
      "Social Media Reach",
      "Mobile App",
      "Community Engagement",
    ],
    color: "from-purple-500 to-purple-600",
    bgGradient: "from-purple-50 to-purple-100",
    nextEvent: "Daily Updates",
  },
];

export default function Cardinals() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-ssc-orange/5 rounded-full translate-x-48 -translate-y-48"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-ssc-purple/5 rounded-full -translate-x-32 translate-y-32"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-ssc-orange/10 px-4 py-2 rounded-full mb-4">
              <Flag className="h-5 w-5 ssc-orange mr-2" />
              <span className="ssc-orange font-semibold">
                Our Cardinal Events
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold ssc-purple mb-6">
              Five Pillars of <span className="ssc-orange">Impact</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              These five core programs define our mission and create lasting
              impact in communities across Nigeria and beyond.
            </p>
          </div>

          {/* Cardinals Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {cardinals.map((cardinal, index) => {
              const Icon = cardinal.icon;
              return (
                <Card
                  key={index}
                  className={`group hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 hover:border-ssc-orange/30 overflow-hidden bg-gradient-to-br ${cardinal.bgGradient}`}
                >
                  <CardHeader className="relative">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-4">
                        <div
                          className={`bg-gradient-to-br ${cardinal.color} w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                        >
                          <Icon className="h-8 w-8 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-xl ssc-purple group-hover:ssc-orange transition-colors duration-300">
                            {cardinal.title}
                          </CardTitle>
                          <div className="flex items-center text-sm text-gray-500 mt-1">
                            <Calendar className="h-4 w-4 mr-1" />
                            {cardinal.nextEvent}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <p className="text-gray-700 mb-6 leading-relaxed">
                      {cardinal.description}
                    </p>

                    {/* Highlights */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {cardinal.highlights.map((highlight, highlightIndex) => (
                        <div
                          key={highlightIndex}
                          className="flex items-center text-sm"
                        >
                          <div
                            className={`w-2 h-2 bg-gradient-to-r ${cardinal.color} rounded-full mr-2`}
                          ></div>
                          <span className="text-gray-600">{highlight}</span>
                        </div>
                      ))}
                    </div>

                    {/* Action Button */}
                    <div className="flex items-center justify-between">
                      <Link href="/events">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-ssc-orange text-ssc-orange hover:bg-ssc-orange hover:text-white transition-all duration-300"
                        >
                          Learn More
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                      <div className="text-xs text-gray-400 font-medium">
                        Program #{index + 1}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Bottom CTA Section */}
          <div className="bg-gradient-to-r from-ssc-orange to-ssc-purple rounded-3xl p-8 md:p-12 text-white text-center">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Make an Impact?
            </h3>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Join us in any of our cardinal events and be part of a movement
              that&apos;s transforming lives and building communities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/events">
                <Button
                  size="lg"
                  className="bg-white text-ssc-purple hover:bg-gray-100 w-full sm:w-auto"
                >
                  View All Events
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-ssc-orange hover:bg-white/10 w-full sm:w-auto"
                >
                  Get Involved
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

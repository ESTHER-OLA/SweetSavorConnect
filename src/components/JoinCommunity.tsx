import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  Heart,
  Star,
  ArrowRight,
  CheckCircle,
  MessageCircle,
  Calendar,
  Gift,
} from "lucide-react";
import Link from "next/link";

const communityFeatures = [
  {
    icon: Users,
    title: "Connect with Like-minded Youth",
    description:
      "Join a vibrant community of purpose-driven young people from across Nigeria and beyond.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Star,
    title: "Access Exclusive Programs",
    description:
      "Get priority access to our workshops, seminars, and leadership development programs.",
    color: "from-yellow-500 to-yellow-600",
  },
  {
    icon: MessageCircle,
    title: "Mentorship Opportunities",
    description:
      "Connect with experienced mentors and become a mentor to others in your journey.",
    color: "from-green-500 to-green-600",
  },
  {
    icon: Calendar,
    title: "Early Event Access",
    description:
      "Be the first to know about upcoming events and secure your spot before general registration.",
    color: "from-purple-500 to-purple-600",
  },
];

const membershipBenefits = [
  "Free access to all SSC events and workshops",
  "Monthly mentorship sessions with industry leaders",
  "Exclusive networking opportunities",
  "Personal development resources and materials",
  "Community service and volunteer opportunities",
  "Leadership training and certification programs",
];

export default function JoinCommunity() {
  return (
    <section className="py-20 gradient-ssc text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-32 -translate-y-32"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-48 translate-y-48"></div>
      <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-yellow-300/20 rounded-full"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-white/10 px-4 py-2 rounded-full mb-4">
              <Heart className="h-5 w-5 text-yellow-300 mr-2" />
              <span className="text-yellow-300 font-semibold">
                Join Our Community
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Become Part of Something{" "}
              <span className="text-yellow-300">Greater</span>
            </h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto leading-relaxed">
              Join thousands of young people who are discovering their purpose,
              building their capacity, and making a lasting impact in their
              communities.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Left Content - Features */}
            <div>
              <h3 className="text-3xl font-bold mb-8">
                Why Join Our Community?
              </h3>
              <div className="space-y-6">
                {communityFeatures.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="flex items-start space-x-4">
                      <div
                        className={`bg-gradient-to-br ${feature.color} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold mb-2">
                          {feature.title}
                        </h4>
                        <p className="opacity-90 leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Content - Membership Benefits */}
            <div>
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <Gift className="h-8 w-8 text-yellow-300 mr-3" />
                    <h3 className="text-2xl font-bold">Membership Benefits</h3>
                  </div>

                  <div className="space-y-4">
                    {membershipBenefits.map((benefit, index) => (
                      <div key={index} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-yellow-300 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="opacity-90">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 p-4 bg-yellow-300/20 rounded-xl border border-yellow-300/30">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-yellow-300 mb-1">
                        100% FREE
                      </div>
                      <div className="text-sm opacity-90">
                        No membership fees required
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/20">
              <h3 className="text-3xl font-bold mb-4">
                Ready to Transform Your Life?
              </h3>
              <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                Take the first step towards discovering your purpose and making
                a meaningful impact. Join our community today and start your
                transformation journey.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/events">
                  <Button
                    size="lg"
                    className="bg-yellow-300 text-ssc-purple hover:bg-yellow-400 w-full sm:w-auto font-semibold"
                  >
                    Join Next Event
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/join-community">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white text-ssc-orange hover:bg-white/10 w-full sm:w-auto"
                  >
                    Join Community
                  </Button>
                </Link>
              </div>

              <div className="mt-8 flex items-center justify-center space-x-8 text-sm opacity-75">
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-2" />
                  5000+ Members
                </div>
                <div className="flex items-center">
                  <Star className="h-4 w-4 mr-2" />
                  15+ Years Experience
                </div>
                <div className="flex items-center">
                  <Heart className="h-4 w-4 mr-2" />
                  100% Impact Focused
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

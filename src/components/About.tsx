import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Users, Target, Heart, Star, Globe, Lightbulb } from "lucide-react"
import Link from "next/link"

export default function About() {
  const impactStats = [
    { number: "5000+", label: "Lives Transformed", icon: Users },
    { number: "50+", label: "Communities Reached", icon: Globe },
    { number: "15+", label: "Years of Impact", icon: Star },
    { number: "100+", label: "Programs Delivered", icon: Lightbulb },
  ]

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-ssc-orange/5 rounded-full -translate-x-32 -translate-y-32"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-ssc-purple/5 rounded-full translate-x-48 translate-y-48"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-ssc-orange/10 px-4 py-2 rounded-full mb-4">
              <Heart className="h-5 w-5 ssc-orange mr-2" />
              <span className="ssc-orange font-semibold">Our Impact Story</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold ssc-purple mb-6">
              Transforming Lives, <span className="ssc-orange">Building Futures</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              For over a decade, Sweet Savour Connect has been at the forefront of youth empowerment, community
              development, and purpose-driven transformation across Nigeria and beyond.
            </p>
          </div>

          {/* Impact Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {impactStats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <Card
                  key={index}
                  className="text-center border-2 border-ssc-orange/10 hover:border-ssc-orange/30 transition-all duration-300 hover:shadow-lg group"
                >
                  <CardContent className="p-6">
                    <div className="bg-gradient-to-br from-ssc-orange to-ssc-purple w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-3xl font-bold ssc-purple mb-2">{stat.number}</div>
                    <div className="text-gray-600 font-medium">{stat.label}</div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-ssc-orange/10 to-ssc-purple/10 p-6 rounded-2xl border border-ssc-orange/20">
                  <div className="flex items-start">
                    <div className="bg-ssc-orange w-12 h-12 rounded-full flex items-center justify-center mr-4 mt-1">
                      <Target className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold ssc-purple mb-2">Purpose-Driven Mission</h3>
                      <p className="text-gray-700 leading-relaxed">
                        We believe every young person has a God-given purpose. Our mission is to help them discover,
                        develop, and deploy their unique gifts to make a lasting impact in their communities.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-ssc-purple/10 to-ssc-orange/10 p-6 rounded-2xl border border-ssc-purple/20">
                  <div className="flex items-start">
                    <div className="bg-ssc-purple w-12 h-12 rounded-full flex items-center justify-center mr-4 mt-1">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold ssc-purple mb-2">Community-Centered Approach</h3>
                      <p className="text-gray-700 leading-relaxed">
                        From urban centers to rural communities, we work hand-in-hand with local leaders and
                        organizations to create sustainable change that addresses real needs and challenges.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-ssc-orange/10 to-ssc-purple/10 p-6 rounded-2xl border border-ssc-orange/20">
                  <div className="flex items-start">
                    <div className="bg-gradient-to-r from-ssc-orange to-ssc-purple w-12 h-12 rounded-full flex items-center justify-center mr-4 mt-1">
                      <Heart className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold ssc-purple mb-2">Holistic Development</h3>
                      <p className="text-gray-700 leading-relaxed">
                        Our programs address spiritual, emotional, intellectual, and social development, ensuring young
                        people are equipped for success in every area of life.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link href="/about">
                  <Button size="lg" className="bg-ssc-orange hover:bg-ssc-orange/90 w-full sm:w-auto">
                    Learn More About Us
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/join-community">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-ssc-purple text-ssc-purple hover:bg-ssc-purple/10 w-full sm:w-auto"
                  >
                    Get Involved
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Content - Visual Elements */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-gradient-to-br from-ssc-orange to-ssc-orange/80 p-6 rounded-2xl text-white">
                    <div className="text-2xl font-bold mb-2">Annual Summit</div>
                    <div className="text-sm opacity-90">Empowering youth across Nigeria</div>
                  </div>
                  <div className="bg-gradient-to-br from-ssc-purple to-ssc-purple/80 p-6 rounded-2xl text-white">
                    <div className="text-2xl font-bold mb-2">Rural Outreach</div>
                    <div className="text-sm opacity-90">Bringing hope to communities</div>
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="bg-gradient-to-br from-ssc-purple/80 to-ssc-orange/80 p-6 rounded-2xl text-white">
                    <div className="text-2xl font-bold mb-2">Leadership Training</div>
                    <div className="text-sm opacity-90">Building tomorrow&apos;s leaders</div>
                  </div>
                  <div className="bg-gradient-to-br from-ssc-orange/80 to-ssc-purple/80 p-6 rounded-2xl text-white">
                    <div className="text-2xl font-bold mb-2">Mentorship</div>
                    <div className="text-sm opacity-90">Guiding personal growth</div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-yellow-300 rounded-full flex items-center justify-center shadow-lg">
                <Star className="h-10 w-10 ssc-purple" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white border-4 border-ssc-orange rounded-full flex items-center justify-center shadow-lg">
                <Heart className="h-6 w-6 ssc-orange" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Eye, Target, Users, Heart, Shield, Star, Sparkles, Handshake } from "lucide-react"
import Image from "next/image"

export default function AboutPage() {
  const values = [
    { name: "Boldness", icon: Shield, description: "Courage to stand for what is right" },
    { name: "Integrity", icon: Star, description: "Honesty and moral uprightness" },
    { name: "Godliness", icon: Heart, description: "Living according to divine principles" },
    { name: "Humility", icon: Users, description: "Modest and respectful approach" },
    { name: "Purity", icon: Sparkles, description: "Clean heart and mind" },
    { name: "Faithfulness", icon: Handshake, description: "Loyalty and commitment" },
    { name: "Fear of God", icon: Eye, description: "Reverence and respect for the divine" },
  ]

  const beliefs = [
    "We believe in God because He is our Creator.",
    "We believe in change because it is the only constant thing in life.",
    "We believe in success because success is in our gene.",
    "We believe in possibilities because with our Father, all things are possible.",
    "We believe in help because we are called to make the world a better place.",
    "We believe in impact, because we are called to impact our world positively.",
  ]

  const whoWeAre = [
    "Agent of Solution in every sphere of life",
    "Molders of Destiny",
    "Builders of Destiny",
    "Light and Salt of this Generation",
    "Capacity Builders",
    "Leaders with a Difference",
  ]

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="py-20 gradient-ssc text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <Image
                src="/ssc-logo.jpg"
                alt="SSC Logo"
                width={100}
                height={100}
                className="rounded-full border-4 border-white/20"
              />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">About Sweet Savour Connect</h1>
            <p className="text-xl md:text-2xl leading-relaxed opacity-90">
              Raising earthly relevant men, building capacities and liberating lives into living a fulfilled life
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="border-2 border-ssc-orange/20 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader className="bg-ssc-orange text-white">
                  <div className="flex items-center">
                    <Eye className="h-8 w-8 mr-3" />
                    <CardTitle className="text-2xl">Our Vision</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    To help the youths of this generation discover their God given purpose, equip and train them to live
                    a life of fulfillment.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-ssc-purple/20 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader className="bg-ssc-purple text-white">
                  <div className="flex items-center">
                    <Target className="h-8 w-8 mr-3" />
                    <CardTitle className="text-2xl">Our Mission</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Reaching out to youths of this generation with word of purpose and vision, thereby raising earthly
                    relevant men in campuses and youth gatherings.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 gradient-ssc-light">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold ssc-purple mb-4">Who We Are</h2>
              <p className="text-xl text-gray-600">We are agents of transformation in every sphere of life</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {whoWeAre.map((item, index) => (
                <Card
                  key={index}
                  className="text-center hover:shadow-lg transition-shadow border-2 border-ssc-orange/10"
                >
                  <CardContent className="p-6">
                    <div className="bg-ssc-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold text-lg">{index + 1}</span>
                    </div>
                    <h3 className="text-lg font-semibold ssc-purple mb-2">{item}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold ssc-purple mb-4">Our Values</h2>
              <p className="text-xl text-gray-600">The principles that guide everything we do</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <Card
                    key={index}
                    className="text-center hover:shadow-lg transition-shadow border-2 border-ssc-purple/10"
                  >
                    <CardContent className="p-6">
                      <div className="bg-ssc-purple w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold ssc-purple mb-2">{value.name}</h3>
                      <p className="text-gray-600 text-sm">{value.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Our Beliefs */}
      <section className="py-20 gradient-ssc text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Beliefs</h2>
              <p className="text-xl opacity-90">The core beliefs that drive our mission and vision</p>
            </div>

            <div className="space-y-6">
              {beliefs.map((belief, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                  <div className="flex items-start">
                    <div className="bg-yellow-300 w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-ssc-purple font-bold">{index + 1}</span>
                    </div>
                    <p className="text-lg leading-relaxed">{belief}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

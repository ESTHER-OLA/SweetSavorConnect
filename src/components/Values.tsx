import { Card, CardContent } from "@/components/ui/card";
import {
  Shield,
  Heart,
  Star,
  Users,
  Sparkles,
  Handshake,
  Eye,
} from "lucide-react";

const values = [
  {
    name: "Boldness",
    icon: Shield,
    description: "Courage to stand for what is right",
    color: "from-red-500 to-red-600",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
  },
  {
    name: "Integrity",
    icon: Star,
    description: "Honesty and moral uprightness",
    color: "from-yellow-500 to-yellow-600",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
  },
  {
    name: "Godliness",
    icon: Heart,
    description: "Living according to divine principles",
    color: "from-pink-500 to-pink-600",
    bgColor: "bg-pink-50",
    borderColor: "border-pink-200",
  },
  {
    name: "Humility",
    icon: Users,
    description: "Modest and respectful approach",
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
  },
  {
    name: "Purity",
    icon: Sparkles,
    description: "Clean heart and mind",
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
  },
  {
    name: "Faithfulness",
    icon: Handshake,
    description: "Loyalty and commitment",
    color: "from-green-500 to-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
  },
  {
    name: "Fear of God",
    icon: Eye,
    description: "Reverence and respect for the divine",
    color: "from-indigo-500 to-indigo-600",
    bgColor: "bg-indigo-50",
    borderColor: "border-indigo-200",
  },
];

export default function Values() {
  return (
    <section className="py-20 gradient-ssc-light relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-ssc-orange rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-ssc-purple rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-ssc-orange rounded-full"></div>
        <div className="absolute bottom-40 right-10 w-28 h-28 bg-ssc-purple rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-ssc-purple/10 px-4 py-2 rounded-full mb-4">
              <Star className="h-5 w-5 ssc-purple mr-2" />
              <span className="ssc-purple font-semibold">Our Core Values</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold ssc-purple mb-6">
              Values That <span className="ssc-orange">Guide Us</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              These seven fundamental values shape our character, guide our
              decisions, and define who we are as an organization.
            </p>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className={`group hover:shadow-2xl transition-all duration-500 border-2 ${value.borderColor} hover:border-opacity-50 hover:-translate-y-2 bg-white/80 backdrop-blur-sm`}
                >
                  <CardContent className="p-6 text-center">
                    <div
                      className={`bg-gradient-to-br ${value.color} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold ssc-purple mb-3 group-hover:ssc-orange transition-colors duration-300">
                      {value.name}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {value.description}
                    </p>

                    {/* Decorative element */}
                    <div
                      className={`w-12 h-1 bg-gradient-to-r ${value.color} mx-auto mt-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    ></div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="text-center">
            <div className="bg-white/60 backdrop-blur-sm border-2 border-ssc-orange/20 rounded-2xl p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold ssc-purple mb-4">
                Living Our Values Daily
              </h3>
              <p className="text-gray-700 leading-relaxed">
                These values aren&apos;t just words on a page—they&apos;re the foundation
                of everything we do. From our leadership decisions to our
                community interactions, these principles guide our path forward.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Users, Target, Heart, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 gradient-ssc opacity-90"></div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-full blur-lg"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <div className="flex items-center mb-6">
              {/* <Image
                src="/ssc-logo.jpg"
                alt="SSC Logo"
                width={80}
                height={80}
                className="rounded-full mr-4 border-4 border-white/20"
              /> */}
              <div>
                <h1 className="text-4xl md:text-6xl font-bold mb-2">
                  Sweet Savour <span className="text-yellow-300">Connect</span>
                </h1>
                <p className="text-xl md:text-2xl font-light opacity-90">
                  Raising Earthly Relevant Men
                </p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/20">
              <p className="text-lg md:text-xl leading-relaxed mb-4">
                A nongovernmental organization with the mandate of{" "}
                <span className="font-semibold text-yellow-300">
                  raising earthly relevant men
                </span>
                ,{" "}
                <span className="font-semibold text-yellow-300">
                  building capacities
                </span>{" "}
                and{" "}
                <span className="font-semibold text-yellow-300">
                  liberating lives
                </span>{" "}
                into living a fulfilled life.
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Annual Youth Summit",
                  "Nigeria Youth Arise",
                  "Marital Therapy",
                  "Rural Development",
                  "Daily Quotes",
                ].map((program, index) => (
                  <span
                    key={index}
                    className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {program}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link href="/events">
                <Button
                  size="lg"
                  className="bg-white text-ssc-purple hover:bg-gray-100 w-full sm:w-auto"
                >
                  Join Our Events
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/about">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-ssc-orange hover:bg-white/10 w-full sm:w-auto"
                >
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-yellow-300">
                  5
                </div>
                <div className="text-sm opacity-90">Cardinal Events</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-yellow-300">
                  1000+
                </div>
                <div className="text-sm opacity-90">Lives Impacted</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-yellow-300">
                  10+
                </div>
                <div className="text-sm opacity-90">Years Active</div>
              </div>
            </div>
          </div>

          {/* Right Content - Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="bg-yellow-300 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-ssc-purple" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Community Building
              </h3>
              <p className="text-white/80 text-sm">
                Bringing people together for positive change and growth
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="bg-yellow-300 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-ssc-purple" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Purpose Driven
              </h3>
              <p className="text-white/80 text-sm">
                Helping youth discover their God-given purpose and potential
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="bg-yellow-300 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <Heart className="h-6 w-6 text-ssc-purple" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Impact Focused
              </h3>
              <p className="text-white/80 text-sm">
                Making lasting differences in communities across Nigeria
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="bg-yellow-300 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <Star className="h-6 w-6 text-ssc-purple" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Excellence
              </h3>
              <p className="text-white/80 text-sm">
                Committed to excellence in all our programs and initiatives
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}

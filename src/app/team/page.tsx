"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Crown, Star } from "lucide-react";
import Image from "next/image";

interface Officer {
  _id: string;
  name: string;
  position: string;
  image?: string;
  bio?: string;
  type: "bot" | "principal";
}

const GET_OFFICERS = process.env.NEXT_PUBLIC_GET_OFFICERS_ENDPOINT;

export default function TeamPage() {
  const [officers, setOfficers] = useState<Officer[]>([]);
  const [activeTab, setActiveTab] = useState<"bot" | "principal">("bot");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOfficers();
  }, []);

  const fetchOfficers = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_GET_OFFICERS_ENDPOINT}`
      );
      if (response.ok) {
        const data = await response.json();
        setOfficers(data);
      }
    } catch (error) {
      console.error("Error fetching officers:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredOfficers = officers.filter(
    (officer) => officer.type === activeTab
  );

  // Default officers if none exist
  const defaultBOTs = [
    {
      _id: "1",
      name: "Dr. Emmanuel Adebayo",
      position: "Chairman, Board of Trustees",
      bio: "Experienced leader with 20+ years in youth development and community transformation",
      type: "bot" as const,
      image: undefined,
    },
    {
      _id: "2",
      name: "Prof. Sarah Okafor",
      position: "Vice Chairman, BOT",
      bio: "Academic and researcher in community development with extensive experience in NGO management",
      type: "bot" as const,
      image: undefined,
    },
    {
      _id: "3",
      name: "Rev. Michael Johnson",
      position: "BOT Member",
      bio: "Pastor and youth mentor with extensive experience in spiritual guidance and leadership development",
      type: "bot" as const,
      image: undefined,
    },
    {
      _id: "4",
      name: "Mrs. Grace Adeleke",
      position: "BOT Member",
      bio: "Social worker and community advocate with a passion for rural development and women empowerment",
      type: "bot" as const,
      image: undefined,
    },
  ];

  const defaultPrincipalOfficers = [
    {
      _id: "5",
      name: "David Ogundimu",
      position: "Executive Director",
      bio: "Passionate about youth empowerment and community development with a vision for transforming lives",
      type: "principal" as const,
      image: undefined,
    },
    {
      _id: "6",
      name: "Blessing Adeyemi",
      position: "Program Director",
      bio: "Expert in program management and implementation with focus on youth development initiatives",
      type: "principal" as const,
    },
    {
      _id: "7",
      name: "Samuel Okoye",
      position: "Finance Director",
      bio: "Financial expert ensuring transparency and accountability in all organizational operations",
      type: "principal" as const,
      image: undefined,
    },
    {
      _id: "8",
      name: "Mercy Akinola",
      position: "Communications Director",
      bio: "Skilled in public relations and community outreach with expertise in digital communications",
      type: "principal" as const,
      image: undefined,
    },
  ];

  const displayOfficers =
    filteredOfficers.length > 0
      ? filteredOfficers
      : activeTab === "bot"
      ? defaultBOTs
      : defaultPrincipalOfficers;

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="py-20 gradient-ssc text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Users className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Team</h1>
            <p className="text-xl md:text-2xl leading-relaxed opacity-90">
              Meet the dedicated individuals leading our mission to raise
              earthly relevant men
            </p>
          </div>
        </div>
      </section>

      {/* Team Navigation */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center space-x-4">
              <Button
                variant={activeTab === "bot" ? "default" : "outline"}
                onClick={() => setActiveTab("bot")}
                className={`${
                  activeTab === "bot"
                    ? "bg-ssc-orange hover:bg-ssc-orange/90"
                    : "border-ssc-orange text-ssc-orange hover:bg-ssc-orange/10"
                }`}
              >
                <Crown className="h-4 w-4 mr-2" />
                Board of Trustees
              </Button>
              <Button
                variant={activeTab === "principal" ? "default" : "outline"}
                onClick={() => setActiveTab("principal")}
                className={`${
                  activeTab === "principal"
                    ? "bg-ssc-purple hover:bg-ssc-purple/90"
                    : "border-ssc-purple text-ssc-purple hover:bg-ssc-purple/10"
                }`}
              >
                <Star className="h-4 w-4 mr-2" />
                Principal Officers
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20 gradient-ssc-light">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold ssc-purple mb-4">
                {activeTab === "bot"
                  ? "Board of Trustees"
                  : "Principal Officers"}
              </h2>
              <p className="text-xl text-gray-600">
                {activeTab === "bot"
                  ? "Our experienced board members providing strategic guidance and oversight"
                  : "Our dedicated team members executing our mission and vision"}
              </p>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-6 text-center">
                      <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
                      <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {displayOfficers.map((officer) => (
                  <Card
                    key={officer._id}
                    className={`text-center hover:shadow-xl transition-all duration-300 border-2 ${
                      activeTab === "bot"
                        ? "border-ssc-orange/20 hover:border-ssc-orange/40"
                        : "border-ssc-purple/20 hover:border-ssc-purple/40"
                    } bg-white/80 backdrop-blur-sm`}
                  >
                    <CardContent className="p-6">
                      <div className="mb-6">
                        {officer.image ? (
                          <Image
                            src={`${GET_OFFICERS}${officer.image}`}
                            alt={officer.name}
                            width={120}
                            height={120}
                            className="rounded-full mx-auto object-cover border-4 border-white shadow-lg"
                          />
                        ) : (
                          <div
                            className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto border-4 border-white shadow-lg ${
                              activeTab === "bot"
                                ? "bg-ssc-orange"
                                : "bg-ssc-purple"
                            }`}
                          >
                            <span className="text-2xl font-bold text-white">
                              {officer.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </span>
                          </div>
                        )}
                      </div>

                      <h3 className="text-xl font-bold ssc-purple mb-2">
                        {officer.name}
                      </h3>
                      <p
                        className={`font-semibold mb-4 ${
                          activeTab === "bot" ? "ssc-orange" : "ssc-purple"
                        }`}
                      >
                        {officer.position}
                      </p>

                      {officer.bio && (
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {officer.bio}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {!loading && displayOfficers.length === 0 && (
              <div className="text-center py-12">
                <Users className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 mb-4">
                  No{" "}
                  {activeTab === "bot"
                    ? "Board of Trustees"
                    : "Principal Officers"}{" "}
                  information available.
                </p>
                <p className="text-sm text-gray-500">
                  Check back soon for team updates!
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface Officer {
  _id: string
  name: string
  position: string
  image?: string
  bio?: string
  type: "bot" | "principal"
}

export default function Officers() {
  const [officers, setOfficers] = useState<Officer[]>([])
  const [activeTab, setActiveTab] = useState<"bot" | "principal">("bot")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOfficers()
  }, [])

  const fetchOfficers = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_GET_OFFICERS_ENDPOINT}`)
      if (response.ok) {
        const data = await response.json()
        setOfficers(data)
      }
    } catch (error) {
      console.error("Error fetching officers:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredOfficers = officers.filter((officer) => officer.type === activeTab)

  // Default officers if none exist
  const defaultBOTs = [
    {
      name: "Dr. Emmanuel Adebayo",
      position: "Chairman, Board of Trustees",
      bio: "Experienced leader with 20+ years in youth development",
    },
    {
      name: "Prof. Sarah Okafor",
      position: "Vice Chairman, BOT",
      bio: "Academic and researcher in community development",
    },
    { name: "Rev. Michael Johnson", position: "BOT Member", bio: "Pastor and youth mentor with extensive experience" },
    { name: "Mrs. Grace Adeleke", position: "BOT Member", bio: "Social worker and community advocate" },
  ]

  const defaultPrincipalOfficers = [
    {
      name: "David Ogundimu",
      position: "Executive Director",
      bio: "Passionate about youth empowerment and community development",
    },
    { name: "Blessing Adeyemi", position: "Program Director", bio: "Expert in program management and implementation" },
    {
      name: "Samuel Okoye",
      position: "Finance Director",
      bio: "Financial expert ensuring transparency and accountability",
    },
    {
      name: "Mercy Akinola",
      position: "Communications Director",
      bio: "Skilled in public relations and community outreach",
    },
  ]

  const displayOfficers =
    filteredOfficers.length > 0 ? filteredOfficers : activeTab === "bot" ? defaultBOTs : defaultPrincipalOfficers

  if (loading) {
    return (
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Team</h2>
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Team</h2>
            <p className="text-xl text-gray-600 mb-8">Meet the dedicated individuals leading our mission</p>

            <div className="flex justify-center space-x-4">
              <Button variant={activeTab === "bot" ? "default" : "outline"} onClick={() => setActiveTab("bot")}>
                Board of Trustees
              </Button>
              <Button
                variant={activeTab === "principal" ? "default" : "outline"}
                onClick={() => setActiveTab("principal")}
              >
                Principal Officers
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayOfficers.map((officer, index) => (
              <Card key={officer._id || index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="mb-4">
                    {officer.image ? (
                      <Image
                        src={`${process.env.NEXT_PUBLIC_GET_OFFICERS_ENDPOINT}${officer.image}`}
                        alt={officer.name}
                        width={120}
                        height={120}
                        className="rounded-full mx-auto object-cover"
                      />
                    ) : (
                      <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                        <span className="text-2xl font-bold text-primary">
                          {officer.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold mb-1">{officer.name}</h3>
                  <p className="text-primary font-medium mb-2">{officer.position}</p>
                  {officer.bio && <p className="text-gray-600 text-sm">{officer.bio}</p>}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

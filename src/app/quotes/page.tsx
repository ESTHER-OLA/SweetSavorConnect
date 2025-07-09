"use client"

import { useState, useEffect } from "react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { Card, CardContent } from "@/components/ui/card"
import { Quote, Calendar, Star } from "lucide-react"

interface QuoteData {
  _id: string
  text: string
  author: string
  date: string
}

export default function QuotesPage() {
  const [quotes, setQuotes] = useState<QuoteData[]>([])
  const [todaysQuote, setTodaysQuote] = useState<QuoteData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchQuotes()
    fetchTodaysQuote()
  }, [])

  const fetchQuotes = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_GET_QUOTES_ENDPOINT}`)
      if (response.ok) {
        const data = await response.json()
        setQuotes(data)
      }
    } catch (error) {
      console.error("Error fetching quotes:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchTodaysQuote = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_GET_TODAY_QUOTES_ENDPOINT}`)
      if (response.ok) {
        const data = await response.json()
        setTodaysQuote(data)
      }
    } catch (error) {
      console.error("Error fetching today's quote:", error)
    }
  }

  const defaultQuote = {
    _id: "default",
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "SSC Team",
    date: new Date().toISOString(),
  }

  const displayTodaysQuote = todaysQuote || defaultQuote

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="py-20 gradient-ssc text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Quote className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Motivational Quotes</h1>
            <p className="text-xl md:text-2xl leading-relaxed opacity-90">
              Daily inspiration to motivate you into a life of success and fulfillment
            </p>
          </div>
        </div>
      </section>

      {/* Today's Quote */}
      <section className="py-20 gradient-ssc-light">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold ssc-purple mb-4">Quote for Today</h2>
              <p className="text-xl text-gray-600">Your daily dose of motivation</p>
            </div>

            <Card className="border-2 border-ssc-orange shadow-2xl bg-white/90 backdrop-blur-sm">
              <CardContent className="p-8 md:p-12 text-center">
                <div className="bg-ssc-orange w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Star className="h-10 w-10 text-white" />
                </div>

                <blockquote className="text-2xl md:text-3xl italic text-gray-700 mb-8 leading-relaxed">
                  &quot;{displayTodaysQuote.text}&quot;
                </blockquote>

                <div className="flex items-center justify-center mb-6">
                  <Calendar className="h-5 w-5 ssc-orange mr-2" />
                  <p className="text-lg ssc-orange font-semibold">- {displayTodaysQuote.author}</p>
                </div>

                <p className="text-sm text-gray-500">
                  {new Date(displayTodaysQuote.date).toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* All Quotes */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold ssc-purple mb-4">All Quotes</h2>
              <p className="text-xl text-gray-600">Browse through our collection of inspirational quotes</p>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-6">
                      <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : quotes.length === 0 ? (
              <div className="text-center py-12">
                <Quote className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 mb-4">No quotes available at the moment.</p>
                <p className="text-sm text-gray-500">Check back soon for daily inspiration!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* {quotes.map((quote, index) => ( */}
                {quotes.map((quote) => (
                  <Card key={quote._id} className="hover:shadow-lg transition-shadow border-2 border-ssc-purple/10">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        <div className="bg-ssc-purple w-10 h-10 rounded-full flex items-center justify-center mr-3">
                          <Quote className="h-5 w-5 text-white" />
                        </div>
                        <div className="text-sm text-gray-500">{new Date(quote.date).toLocaleDateString()}</div>
                      </div>

                      <blockquote className="text-gray-700 italic mb-4 leading-relaxed">&quot;{quote.text}&quot;</blockquote>

                      <p className="text-ssc-orange font-semibold">- {quote.author}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

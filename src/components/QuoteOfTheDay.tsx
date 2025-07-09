"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Quote, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";

interface QuoteData {
  _id: string;
  text: string;
  author: string;
  date: string;
}

export default function QuoteOfTheDay() {
  const [quote, setQuote] = useState<QuoteData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTodaysQuote();
  }, []);

  const fetchTodaysQuote = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_GET_TODAY_QUOTES_ENDPOINT}`);
      if (response.ok) {
        const data = await response.json();
        setQuote(data);
      }
    } catch (error) {
      console.error("Error fetching quote:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="py-20 gradient-ssc-light">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-ssc-orange/20 shadow-xl">
              <CardContent className="p-8 text-center">
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  const defaultQuote = {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "SSC Team",
  };

  const displayQuote = quote || defaultQuote;

  return (
    <section className="py-20 gradient-ssc-light">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="border-2 border-ssc-orange/20 shadow-xl bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <div className="bg-ssc-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Quote className="h-8 w-8 text-white" />
              </div>

              <div className="flex items-center justify-center mb-4">
                <Calendar className="h-5 w-5 ssc-purple mr-2" />
                <h2 className="text-2xl font-bold ssc-purple">
                  Motivational Quote for Today
                </h2>
              </div>

              <blockquote className="text-xl md:text-2xl italic text-gray-700 mb-6 leading-relaxed">
                &quot;{displayQuote.text}&quot;
              </blockquote>

              <p className="text-lg ssc-orange font-semibold mb-6">
                - {displayQuote.author}
              </p>

              <Link href="/quotes">
                <Button className="bg-ssc-purple hover:bg-ssc-purple/90 text-white">
                  View All Quotes
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

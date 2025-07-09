"use client";

import type React from "react";

import { useState } from "react";
// import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import {
  Users,
  Heart,
  Star,
  CheckCircle,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  age: string;
  occupation: string;
  location: string;
  interests: string[];
  motivation: string;
  howDidYouHear: string;
  agreeToTerms: boolean;
}

export default function JoinCommunityPage() {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    age: "",
    occupation: "",
    location: "",
    interests: [],
    motivation: "",
    howDidYouHear: "",
    agreeToTerms: false,
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState("");
  // const router = useRouter();

  const interestOptions = [
    "Leadership Development",
    "Youth Empowerment",
    "Community Service",
    "Spiritual Growth",
    "Career Development",
    "Entrepreneurship",
    "Social Impact",
    "Mentorship",
    "Networking",
    "Personal Development",
  ];

  const howDidYouHearOptions = [
    "Social Media",
    "Friend/Family",
    "Event",
    "Website",
    "WhatsApp",
    "Church/Religious Organization",
    "School/University",
    "Other",
  ];

  const handleInputChange = (
    field: keyof FormData,
    value: string | boolean | string[]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleInterestChange = (interest: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      interests: checked
        ? [...prev.interests, interest]
        : prev.interests.filter((i) => i !== interest),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.agreeToTerms) {
      toast.error("Please agree to the terms and conditions");
      return;
    }

    if (formData.interests.length === 0) {
      toast.error("Please select at least one interest");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_JOINCOMMUNITY_ENDPOINT}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          age: Number.parseInt(formData.age),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(true);
        setWhatsappLink(data.whatsappLink);
        toast.success(
          "Welcome to SSC Community! Your application has been submitted successfully."
        );
      } else {
        toast.error(data.message || "Failed to join community");
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Network error. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen">
        <Header />
        <section className="py-20 gradient-ssc-light">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <Card className="border-2 border-ssc-orange/20 shadow-xl bg-white/90 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="h-10 w-10 text-green-600" />
                  </div>

                  <h1 className="text-3xl font-bold ssc-purple mb-4">
                    Welcome to SSC Community!
                  </h1>
                  <p className="text-gray-600 mb-8 leading-relaxed">
                    Congratulations! Your application has been submitted
                    successfully. You are now part of the Sweet Savour Connect
                    community.
                  </p>

                  <div className="bg-ssc-orange/10 p-6 rounded-xl border border-ssc-orange/20 mb-8">
                    <h3 className="text-xl font-semibold ssc-purple mb-4">
                      Next Steps:
                    </h3>
                    <div className="space-y-3 text-left">
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                        <span>
                          Your application is being reviewed by our team
                        </span>
                      </div>
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                        <span>
                          {"You'll"} receive a welcome email within 24 hours
                        </span>
                      </div>
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                        <span>Join our WhatsApp community group below</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <Button
                        size="lg"
                        className="w-full bg-green-600 hover:bg-green-700 text-white"
                      >
                        <MessageCircle className="h-5 w-5 mr-2" />
                        Join WhatsApp Community
                      </Button>
                    </a>

                    <Link href="/events">
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full border-ssc-orange text-ssc-orange hover:bg-ssc-orange/10"
                      >
                        Explore Upcoming Events
                        <ArrowRight className="h-5 w-5 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="py-20 gradient-ssc text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Users className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Join Our Community
            </h1>
            <p className="text-xl md:text-2xl leading-relaxed opacity-90">
              Become part of a vibrant community of purpose-driven young people
              making a difference
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 gradient-ssc-light">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Benefits Sidebar */}
              <div className="lg:col-span-1">
                <Card className="sticky top-8 border-2 border-ssc-orange/20">
                  <CardHeader>
                    <CardTitle className="flex items-center ssc-purple">
                      <Heart className="h-6 w-6 mr-2" />
                      Community Benefits
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        "Free access to all events",
                        "Monthly mentorship sessions",
                        "Networking opportunities",
                        "Leadership training",
                        "Personal development resources",
                        "Community service projects",
                        "WhatsApp community group",
                        "Priority event registration",
                      ].map((benefit, index) => (
                        <div key={index} className="flex items-start">
                          <Star className="h-4 w-4 ssc-orange mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">
                            {benefit}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Form */}
              <div className="lg:col-span-2">
                <Card className="border-2 border-ssc-orange/20 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-ssc-orange to-ssc-purple text-white">
                    <CardTitle className="text-2xl">
                      Community Application Form
                    </CardTitle>
                    <p className="opacity-90">
                      Tell us about yourself and join our community
                    </p>
                  </CardHeader>
                  <CardContent className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Personal Information */}
                      <div>
                        <h3 className="text-lg font-semibold ssc-purple mb-4">
                          Personal Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="firstName">First Name *</Label>
                            <Input
                              id="firstName"
                              value={formData.firstName}
                              onChange={(e) =>
                                handleInputChange("firstName", e.target.value)
                              }
                              required
                              placeholder="Enter your first name"
                            />
                          </div>
                          <div>
                            <Label htmlFor="lastName">Last Name *</Label>
                            <Input
                              id="lastName"
                              value={formData.lastName}
                              onChange={(e) =>
                                handleInputChange("lastName", e.target.value)
                              }
                              required
                              placeholder="Enter your last name"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Contact Information */}
                      <div>
                        <h3 className="text-lg font-semibold ssc-purple mb-4">
                          Contact Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="email">Email Address *</Label>
                            <Input
                              id="email"
                              type="email"
                              value={formData.email}
                              onChange={(e) =>
                                handleInputChange("email", e.target.value)
                              }
                              required
                              placeholder="your.email@example.com"
                            />
                          </div>
                          <div>
                            <Label htmlFor="phone">Phone Number *</Label>
                            <Input
                              id="phone"
                              type="tel"
                              value={formData.phone}
                              onChange={(e) =>
                                handleInputChange("phone", e.target.value)
                              }
                              required
                              placeholder="+234 123 456 7890"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Additional Details */}
                      <div>
                        <h3 className="text-lg font-semibold ssc-purple mb-4">
                          Additional Details
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <Label htmlFor="age">Age *</Label>
                            <Input
                              id="age"
                              type="number"
                              min="16"
                              max="100"
                              value={formData.age}
                              onChange={(e) =>
                                handleInputChange("age", e.target.value)
                              }
                              required
                              placeholder="25"
                            />
                          </div>
                          <div>
                            <Label htmlFor="occupation">Occupation *</Label>
                            <Input
                              id="occupation"
                              value={formData.occupation}
                              onChange={(e) =>
                                handleInputChange("occupation", e.target.value)
                              }
                              required
                              placeholder="Student, Engineer, etc."
                            />
                          </div>
                          <div>
                            <Label htmlFor="location">Location *</Label>
                            <Input
                              id="location"
                              value={formData.location}
                              onChange={(e) =>
                                handleInputChange("location", e.target.value)
                              }
                              required
                              placeholder="Lagos, Nigeria"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Interests */}
                      <div>
                        <Label className="text-lg font-semibold ssc-purple">
                          Areas of Interest *
                        </Label>
                        <p className="text-sm text-gray-600 mb-4">
                          Select all that apply
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {interestOptions.map((interest) => (
                            <div
                              key={interest}
                              className="flex items-center space-x-2"
                            >
                              <Checkbox
                                id={interest}
                                checked={formData.interests.includes(interest)}
                                onCheckedChange={(checked) =>
                                  handleInterestChange(
                                    interest,
                                    checked as boolean
                                  )
                                }
                              />
                              <Label
                                htmlFor={interest}
                                className="text-sm cursor-pointer"
                              >
                                {interest}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Motivation */}
                      <div>
                        <Label htmlFor="motivation">
                          Why do you want to join our community? *
                        </Label>
                        <Textarea
                          id="motivation"
                          value={formData.motivation}
                          onChange={(e) =>
                            handleInputChange("motivation", e.target.value)
                          }
                          required
                          placeholder="Tell us what motivates you to join SSC community..."
                          rows={4}
                        />
                      </div>

                      {/* How did you hear */}
                      <div>
                        <Label htmlFor="howDidYouHear">
                          How did you hear about us? *
                        </Label>
                        <Select
                          value={formData.howDidYouHear}
                          onValueChange={(value) =>
                            handleInputChange("howDidYouHear", value)
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select an option" />
                          </SelectTrigger>
                          <SelectContent>
                            {howDidYouHearOptions.map((option) => (
                              <SelectItem key={option} value={option}>
                                {option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Terms and Conditions */}
                      <div className="flex items-start space-x-2">
                        <Checkbox
                          id="agreeToTerms"
                          checked={formData.agreeToTerms}
                          onCheckedChange={(checked) =>
                            handleInputChange(
                              "agreeToTerms",
                              checked as boolean
                            )
                          }
                        />
                        <Label
                          htmlFor="agreeToTerms"
                          className="text-sm cursor-pointer"
                        >
                          I agree to the{" "}
                          <Link
                            href="/terms"
                            className="text-ssc-orange hover:underline"
                          >
                            Terms and Conditions
                          </Link>{" "}
                          and{" "}
                          <Link
                            href="/privacy"
                            className="text-ssc-orange hover:underline"
                          >
                            Privacy Policy
                          </Link>
                        </Label>
                      </div>

                      <Button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-ssc-orange hover:bg-ssc-orange/90 text-white py-3 text-lg"
                      >
                        {loading ? "Submitting..." : "Join Community"}
                        {!loading && <ArrowRight className="ml-2 h-5 w-5" />}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

"use client";

import type React from "react";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
  
    if (!CONTACT_ENDPOINT) {
      toast.error("Contact form is not configured.");
      return;
    }
  
    const formElement = e.currentTarget;
  
    const faxNumber = (
      formElement.elements.namedItem("faxNumber") as HTMLInputElement
    )?.value || "";
  
    const payload = {
      ...formData,
      faxNumber,
    };
  
    console.log("Contact submission payload:", payload);
  
    setLoading(true);
  
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
  
      const responseText = await response.text();

let data;

try {
  data = responseText ? JSON.parse(responseText) : {};
} catch {
  console.error("Backend returned a non-JSON response:", {
    status: response.status,
    responseText,
  });

  throw new Error(
    "We couldn't confirm your submission. Please try again later."
  );
}

console.log("Contact API response:", {
  status: response.status,
  data,
});

if (!response.ok || !data.success) {
  throw new Error(
    data.message || "Unable to send your message."
  );
}

// Show success if MongoDB received the message.
if (data.data?.databaseSaved) {
  toast.success(
    "Message received! Your enquiry has been saved successfully. Thank you for contacting SSC."
  );
} else {
  toast.success(data.message);
};
  
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
  
      formElement.reset();
  
    } catch (error) {
      console.error("Contact form error:", error);
  
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

 const handleInputChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
  const { name, value } = e.target;

  setFormData((previous) => ({
    ...previous,
    [name]: value,
  }));
};

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="py-20 gradient-ssc text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Mail className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl md:text-2xl leading-relaxed opacity-90">
              Get in touch with us. {"We'd"} love to hear from you and answer
              any questions you may have.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 gradient-ssc-light">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              <Card className="text-center hover:shadow-lg transition-shadow border-2 border-ssc-orange/20">
                <CardContent className="p-6">
                  <div className="bg-ssc-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold ssc-purple mb-2">
                    Email Us
                  </h3>
                  <p className="text-gray-600 text-sm mb-2">
                    sweetsavourconnect@gmail.com
                  </p>
                  {/* <p className="text-gray-600 text-sm">
                    contact@sweetsavourconnect.org
                  </p> */}
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow border-2 border-ssc-purple/20">
                <CardContent className="p-6">
                  <div className="bg-ssc-purple w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold ssc-purple mb-2">
                    Call Us
                  </h3>
                  <p className="text-gray-600 text-sm mb-2">
                    +234 816 749 9350
                  </p>
                  <p className="text-gray-600 text-sm">+234 703 426 2284</p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow border-2 border-ssc-orange/20">
                <CardContent className="p-6">
                  <div className="bg-ssc-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold ssc-purple mb-2">
                    Visit Us
                  </h3>
                  {/* <p className="text-gray-600 text-sm mb-2">
                    123 Community Street
                  </p> */}
                  <p className="text-gray-600 text-sm">Lagos, Nigeria</p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow border-2 border-ssc-purple/20">
                <CardContent className="p-6">
                  <div className="bg-ssc-purple w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold ssc-purple mb-2">
                    Office Hours
                  </h3>
                  <p className="text-gray-600 text-sm mb-2">
                    Mon - Fri: 9AM - 5PM
                  </p>
                  <p className="text-gray-600 text-sm">Sat: 10AM - 2PM</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold ssc-purple mb-4">
                Send Us a Message
              </h2>
              <p className="text-xl text-gray-600">
                Fill out the form below and {"we'll"} get back to you as soon as
                possible
              </p>
            </div>

            <Card className="border-2 border-ssc-orange/20 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-ssc-orange to-ssc-purple text-white">
                <CardTitle className="text-2xl text-center">
                  Contact Form
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                <input
  type="text"
  name="faxNumber"
  defaultValue=""
  tabIndex={-1}
  autoComplete="new-password"
  aria-hidden="true"
  className="absolute -left-[9999px] h-0 w-0"
/>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label
                        htmlFor="name"
                        className="text-ssc-purple font-semibold"
                      >
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your full name"
                        className="border-2 border-gray-200 focus:border-ssc-orange"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="email"
                        className="text-ssc-purple font-semibold"
                      >
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your email address"
                        className="border-2 border-gray-200 focus:border-ssc-orange"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label
                        htmlFor="phone"
                        className="text-ssc-purple font-semibold"
                      >
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Enter your phone number"
                        className="border-2 border-gray-200 focus:border-ssc-orange"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="subject"
                        className="text-ssc-purple font-semibold"
                      >
                        Subject *
                      </Label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter message subject"
                        className="border-2 border-gray-200 focus:border-ssc-orange"
                      />
                    </div>
                  </div>

                  <div>
                    <Label
                      htmlFor="message"
                      className="text-ssc-purple font-semibold"
                    >
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your message here..."
                      rows={6}
                      className="border-2 border-gray-200 focus:border-ssc-orange"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-ssc-orange hover:bg-ssc-orange/90 text-white py-3 text-lg"
                  >
                    {loading ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="h-5 w-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-20 gradient-ssc text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Follow Us</h2>
            <p className="text-xl mb-8 opacity-90">
              Stay connected with us on social media for updates and inspiration
            </p>

            <div className="flex justify-center space-x-6">
              <a
                href="#"
                className="bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all duration-300 hover:scale-110"
              >
                <Facebook className="h-8 w-8" />
              </a>
              <a
                href="#"
                className="bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all duration-300 hover:scale-110"
              >
                <Twitter className="h-8 w-8" />
              </a>
              <a
                href="#"
                className="bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all duration-300 hover:scale-110"
              >
                <Instagram className="h-8 w-8" />
              </a>
              <a
                href="#"
                className="bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all duration-300 hover:scale-110"
              >
                <Linkedin className="h-8 w-8" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

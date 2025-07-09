"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {Users, Mail, Download, Send } from "lucide-react";

interface Registration {
  _id: string;
  name: string;
  email: string;
  phone: string;
  organization?: string;
  registrationDate: string;
}

interface Event {
  _id: string;
  title: string;
  date: string;
  location: string;
}

const EVENTS_REGSD_ENDPOINT = process.env.NEXT_PUBLIC_GET_REGISTRATION_ENDPOINT;
const GET_EVENTS_ENDPOINT = process.env.NEXT_PUBLIC_GET_EVENTS_ENDPOINT;
const EXPORT_REGS_ENDPOINT =
  process.env.NEXT_PUBLIC_EXPORT_REGISTERED_DATA_ENDPOINT;
const SEND_BULK_EMAIL = process.env.NEXT_PUBLIC_POST_BULKSMS_ENDPOINT;

export default function EventRegistrations() {
  const params = useParams();
  const router = useRouter();

  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEmailDialogOpen, setIsEmailDialogOpen] = useState(false);
  const [emailData, setEmailData] = useState({
    subject: "",
    message: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/admin/login");
      return;
    }
    fetchRegistrations();
    fetchEvent();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id, router]);

  const fetchRegistrations = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch(`${EVENTS_REGSD_ENDPOINT}${params.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        setRegistrations(data);
      }
    } catch (error) {
      console.error("Error fetching registrations:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchEvent = async () => {
    try {
      const response = await fetch(`${GET_EVENTS_ENDPOINT}`);
      if (response.ok) {
        const events = await response.json();
        const foundEvent = events.find((e: Event) => e._id === params.id);
        setEvent(foundEvent || null);
      }
    } catch (error) {
      console.error("Error fetching event:", error);
    }
  };

  const downloadRegistrations = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch(`${EXPORT_REGS_ENDPOINT}/${params.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${event?.title || "event"}-registrations.csv`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        toast.success("Registrations downloaded successfully");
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

  const sendBulkEmail = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch(`${SEND_BULK_EMAIL}${params.id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(emailData),
      });

      if (response.ok) {
        const data = await response.json();
        toast.success(
          `Bulk email prepared for ${data.emailData.totalRecipients} recipients`
        );
        setIsEmailDialogOpen(false);
        setEmailData({ subject: "", message: "" });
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

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b p-6 justify-end flex">
        <Button onClick={downloadRegistrations} variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
        {registrations.length > 0 && (
          <Dialog open={isEmailDialogOpen} onOpenChange={setIsEmailDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Mail className="h-4 w-4 mr-2" />
                Send Bulk Email
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Send Bulk Email to Registrants</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    value={emailData.subject}
                    onChange={(e) =>
                      setEmailData({
                        ...emailData,
                        subject: e.target.value,
                      })
                    }
                    placeholder="Email subject"
                  />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={emailData.message}
                    onChange={(e) =>
                      setEmailData({
                        ...emailData,
                        message: e.target.value,
                      })
                    }
                    placeholder="Email message"
                    rows={6}
                  />
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-800">
                    This email will be sent to {registrations.length} registered
                    participants.
                  </p>
                </div>
                <Button onClick={sendBulkEmail} className="w-full">
                  <Send className="h-4 w-4 mr-2" />
                  Send Email
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Stats Card */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Registration Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    {registrations.length}
                  </div>
                  <div className="text-sm text-gray-600">
                    Total Registrations
                  </div>
                </div>
                {event && (
                  <>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600">
                        {new Date(event.date).toLocaleDateString()}
                      </div>
                      <div className="text-sm text-gray-600">Event Date</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-800">
                        {event.location}
                      </div>
                      <div className="text-sm text-gray-600">Location</div>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Registrations List */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : registrations.length === 0 ? (
            <div className="text-center py-12">
              <Users className="h-16 w-16 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600 mb-4">
                No registrations yet for this event.
              </p>
              <p className="text-sm text-gray-500">
                Registrations will appear here once people sign up.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {registrations.map((registration) => (
                <Card
                  key={registration._id}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {registration.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {registration.email}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <div className="text-sm">
                          <span className="font-medium">Phone:</span>{" "}
                          {registration.phone}
                        </div>
                        {registration.organization && (
                          <div className="text-sm">
                            <span className="font-medium">Organization:</span>{" "}
                            {registration.organization}
                          </div>
                        )}
                        <div className="text-sm">
                          <span className="font-medium">Registered:</span>{" "}
                          {new Date(
                            registration.registrationDate
                          ).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

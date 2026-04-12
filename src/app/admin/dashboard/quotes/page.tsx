"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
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
import { Plus, Edit, Trash2, Quote, Calendar, ImageIcon } from "lucide-react";
import Image from "next/image";
import DeleteConfirmModal from "@/components/deleteConfirmation";

interface QuoteData {
  _id: string;
  text: string;
  author: string;
  date: string;
  image?: string;
}

const GET_QUOTES = process.env.NEXT_PUBLIC_GET_QUOTES_ENDPOINT;
const POST_QUOTES = process.env.NEXT_PUBLIC_POST_QUOTES_ENDPOINT;
const DELETE_QUOTES = process.env.NEXT_PUBLIC_DELETE_QUOTES_ENDPOINT;
const PUT_QUOTES = process.env.NEXT_PUBLIC_PUT_QUOTES_ENDPOINT;

export default function AdminQuotes() {
  const [quotes, setQuotes] = useState<QuoteData[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingQuote, setEditingQuote] = useState<QuoteData | null>(null);
  const router = useRouter();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [formData, setFormData] = useState({
    text: "",
    author: "SSC Team",
    date: new Date().toISOString().split("T")[0],
    image: null as File | null,
  });

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/admin/login");
      return;
    }
    fetchQuotes();
  }, [router]);

  const fetchQuotes = async () => {
    try {
      const response = await fetch(`${GET_QUOTES}`);
      if (response.ok) {
        const data = await response.json();
        setQuotes(data);
      }
    } catch (error) {
      console.error("Error fetching quotes:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("adminToken");
    const formDataToSend = new FormData();

    formDataToSend.append("text", formData.text);
    formDataToSend.append("author", formData.author);
    formDataToSend.append("date", formData.date);

    if (formData.image) {
      formDataToSend.append("image", formData.image);
    }

    try {
      const url = editingQuote
        ? `${PUT_QUOTES}/${editingQuote._id}`
        : POST_QUOTES;

      const response = await fetch(url as string, {
        method: editingQuote ? "PUT" : "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formDataToSend,
      });

      if (response.ok) {
        toast.success(
          `Success Quote ${editingQuote ? "updated" : "created"} successfully`,
        );
        setIsDialogOpen(false);
        resetForm();
        fetchQuotes();
      } else {
        const data = await response.json();
        toast.error(data.message || "Operation failed");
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

  const handleDelete = async () => {
    if (!deleteId) return;

    const token = localStorage.getItem("adminToken");
    setIsDeleting(true);
    try {
      const response = await fetch(`${DELETE_QUOTES}/${deleteId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        toast.success("Quote deleted successfully");
        fetchQuotes();
      } else {
        toast.error("Failed to delete quote");
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Network error. Please try again.");
      }
    } finally {
      setIsDeleting(false);
      setDeleteId(null);
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      text: "",
      author: "SSC Team",
      date: new Date().toISOString().split("T")[0],
      image: null,
    });
    setEditingQuote(null);
  };

  const openEditDialog = (quote: QuoteData) => {
    setFormData({
      text: quote.text,
      author: quote.author,
      date: quote.date.split("T")[0],
      image: null,
    });
    setEditingQuote(quote);
    setIsDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-ssc-purple">
                Manage Quotes
              </h1>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-ssc-purple" onClick={resetForm}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Quote
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>
                    {editingQuote ? "Edit Quote" : "Add New Quote"}
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="text">Quote Text</Label>
                    <Textarea
                      id="text"
                      value={formData.text}
                      onChange={(e) =>
                        setFormData({ ...formData, text: e.target.value })
                      }
                      required
                      placeholder="Enter the motivational quote..."
                      rows={4}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="author">Author</Label>
                      <Input
                        id="author"
                        value={formData.author}
                        onChange={(e) =>
                          setFormData({ ...formData, author: e.target.value })
                        }
                        placeholder="Quote author"
                      />
                    </div>
                    <div>
                      <Label htmlFor="date">Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) =>
                          setFormData({ ...formData, date: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="image">Quote Design Image</Label>
                    <div className="mt-2">
                      <Input
                        id="image"
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            image: e.target.files?.[0] || null,
                          })
                        }
                        className="cursor-pointer"
                      />
                      <p className="text-sm text-gray-500 mt-1">
                        Upload a designed motivational quote image (JPG, PNG,
                        etc.)
                      </p>
                    </div>
                  </div>

                  {editingQuote?.image && (
                    <div>
                      <Label>Current Image</Label>
                      <div className="mt-2 relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
                        <Image
                          src={`${PUT_QUOTES}${editingQuote.image}`}
                          alt="Current quote design"
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>
                  )}

                  <Button type="submit" className="w-full">
                    {editingQuote ? "Update Quote" : "Add Quote"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-48 bg-gray-200 rounded mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quotes.map((quote) => (
                <Card
                  key={quote._id}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-6">
                    {/* Quote Image or Text Display */}
                    <div className="mb-4">
                      {quote.image ? (
                        <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden mb-4">
                          <Image
                            src={`${GET_QUOTES}${quote.image}`}
                            alt="Quote design"
                            fill
                            className="object-contain hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                            <ImageIcon className="h-3 w-3 inline mr-1" />
                            Design
                          </div>
                        </div>
                      ) : (
                        <div className="bg-gradient-to-br from-ssc-orange to-ssc-purple p-6 rounded-lg text-white mb-4">
                          <Quote className="h-8 w-8 mb-3 opacity-80" />
                          <blockquote className="text-sm italic leading-relaxed">
                            &quot;{quote.text}&quot;
                          </blockquote>
                        </div>
                      )}
                    </div>

                    {/* Quote Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-500">
                        <Quote className="h-4 w-4 mr-2" />
                        <span className="font-medium">Author:</span>
                        <span className="ml-1">{quote.author}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="h-4 w-4 mr-2" />
                        <span className="font-medium">Date:</span>
                        <span className="ml-1">
                          {new Date(quote.date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    {/* Quote Text (always show for reference) */}
                    <div className="bg-gray-50 p-3 rounded-lg mb-4">
                      <p className="text-sm text-gray-700 italic line-clamp-3">
                        &quot;{quote.text}&quot;
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-between space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openEditDialog(quote)}
                        className="flex-1"
                      >
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => setDeleteId(quote._id)}
                        className="flex-1"
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {!loading && quotes.length === 0 && (
            <div className="text-center py-12">
              <Quote className="h-16 w-16 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600 mb-4">No quotes added yet.</p>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-ssc-purple" onClick={resetForm}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Quote
                  </Button>
                </DialogTrigger>
              </Dialog>
            </div>
          )}
        </div>
      </main>
      <DeleteConfirmModal
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        loading={isDeleting}
        title="Delete Quote"
        description="Are you sure you want to delete this Quote? This action cannot be undone."
      />
    </div>
  );
}

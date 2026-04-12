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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Plus, Edit, Trash2 } from "lucide-react";
import Image from "next/image";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DeleteConfirmModal from "@/components/deleteConfirmation";

interface Officer {
  _id: string;
  name: string;
  position: string;
  image?: string;
  bio?: string;
  type: "bot" | "principal";
}

const GET_ALL_OFFICERS = process.env.NEXT_PUBLIC_GET_OFFICERS_ENDPOINT;
const EDIT_OFFICERS_ENDPOINT = process.env.NEXT_PUBLIC_PUT_OFFICERS_ENDPOINT;
const POST_OFFICERS_ENDPOINT = process.env.NEXT_PUBLIC_POST_OFFICERS_ENDPOINT;
const DELETE_OFFICER_ENDPOINT =
  process.env.NEXT_PUBLIC_DELETE_OFFICERS_ENDPOINT;

export default function AdminOfficers() {
  const [officers, setOfficers] = useState<Officer[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingOfficer, setEditingOfficer] = useState<Officer | null>(null);
  const [activeTab, setActiveTab] = useState<"bot" | "principal">("bot");
  const router = useRouter();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    position: "",
    bio: "",
    type: "bot" as "bot" | "principal",
    image: null as File | null,
  });

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/admin/login");
      return;
    }
    fetchOfficers();
  }, [router]);

  const fetchOfficers = async () => {
    try {
      const response = await fetch(`${GET_ALL_OFFICERS}`);
      if (response.ok) {
        const rawData = await response.json();
        const validatedOfficers = (rawData as Officer[]).filter(
          (officer): officer is Officer => typeof officer._id === "string",
        );
        setOfficers(validatedOfficers);
        // const data = await response.json();
        // setOfficers(data);
      }
    } catch (error) {
      console.error("Error fetching officers:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("adminToken");
    const formDataToSend = new FormData();

    formDataToSend.append("name", formData.name);
    formDataToSend.append("position", formData.position);
    formDataToSend.append("bio", formData.bio);
    formDataToSend.append("type", formData.type);

    if (formData.image) {
      formDataToSend.append("image", formData.image);
    }

    try {
      const url = editingOfficer
        ? `${EDIT_OFFICERS_ENDPOINT}/${editingOfficer._id}`
        : POST_OFFICERS_ENDPOINT;

      const response = await fetch(url as string, {
        method: editingOfficer ? "PUT" : "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formDataToSend,
      });

      if (response.ok) {
        toast.success(
          `Officer ${editingOfficer ? "updated" : "created"} successfully`,
        );
        setIsDialogOpen(false);
        resetForm();
        fetchOfficers();
      } else {
        const data = await response.json();
        toast.error(data.message || "Operation failed");
      }
    } catch (error) {
      console.error(error);
      toast("Network error. Please try again.");
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    const token = localStorage.getItem("adminToken");
    setIsDeleting(true);

    try {
      const response = await fetch(`${DELETE_OFFICER_ENDPOINT}/${deleteId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        toast.success("Officer deleted successfully");
        fetchOfficers();
      } else {
        toast("Failed to delete officer");
      }
    } catch (error) {
      console.error(error);
      toast.error("Network error. Please try again.");
    } finally {
      setIsDeleting(false);
      setDeleteId(null);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      position: "",
      bio: "",
      type: "bot",
      image: null,
    });
    setEditingOfficer(null);
  };

  const openEditDialog = (officer: Officer) => {
    setFormData({
      name: officer.name,
      position: officer.position,
      bio: officer.bio || "",
      type: officer.type,
      image: null,
    });
    setEditingOfficer(officer);
    setIsDialogOpen(true);
  };

  const filteredOfficers = officers.filter(
    (officer) => officer.type === activeTab,
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b flex flex-row justify-between p-6">
        <Tabs
          defaultValue="Pending"
          value={activeTab}
          onValueChange={(value) => {
            if (value === "bot" || value === "principal") {
              setActiveTab(value);
            }
          }}
        >
          <TabsList>
            <TabsTrigger value="bot" className="flex items-center gap-2">
              {activeTab === "bot" && (
                <span className="inline-block w-3 h-3 rounded-full bg-[#e67817]"></span>
              )}
              Board of Trustees
            </TabsTrigger>
            <TabsTrigger value="principal" className="flex items-center gap-2">
              {activeTab === "principal" && (
                <span className="inline-block w-3 h-3 rounded-full bg-[#e67817]"></span>
              )}
              Principal Officers
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-ssc-purple" onClick={resetForm}>
              <Plus className="h-4 w-4 mr-2" />
              Add Officer
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingOfficer ? "Edit Officer" : "Add New Officer"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label className="mb-2" htmlFor="name">
                  Name
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <Label className="mb-2" htmlFor="position">
                  Position
                </Label>
                <Input
                  id="position"
                  value={formData.position}
                  onChange={(e) =>
                    setFormData({ ...formData, position: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <Label className="mb-2" htmlFor="type">
                  Type
                </Label>
                <Select
                  value={formData.type}
                  onValueChange={(value: "bot" | "principal") =>
                    setFormData({ ...formData, type: value })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bot">Board of Trustees</SelectItem>
                    <SelectItem value="principal">Principal Officer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="mb-2" htmlFor="bio">
                  Bio
                </Label>
                <Textarea
                  id="bio"
                  value={formData.bio}
                  onChange={(e) =>
                    setFormData({ ...formData, bio: e.target.value })
                  }
                  rows={3}
                />
              </div>
              <div>
                <Label className="mb-2" htmlFor="image">
                  Image
                </Label>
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
                />
              </div>
              <Button type="submit" className="w-full bg-ssc-purple">
                {editingOfficer ? "Update Officer" : "Add Officer"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOfficers.map((officer) => (
                <Card key={officer._id} className="text-center">
                  <CardContent className="p-6">
                    <div className="mb-4">
                      {officer.image ? (
                        <Image
                          src={officer.image}
                          alt={officer.name}
                          width={96}
                          height={96}
                          className="rounded-full mx-auto object-cover"
                        />
                      ) : (
                        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                          <span className="text-xl font-bold text-primary">
                            {officer.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold mb-1">
                      {officer.name}
                    </h3>
                    <p className="text-primary font-medium mb-2">
                      {officer.position}
                    </p>
                    {officer.bio && (
                      <p className="text-gray-600 text-sm mb-4">
                        {officer.bio}
                      </p>
                    )}
                    <div className="flex justify-center space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openEditDialog(officer)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => setDeleteId(officer._id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {!loading && filteredOfficers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">
                No{" "}
                {activeTab === "bot"
                  ? "Board of Trustees"
                  : "Principal Officers"}{" "}
                added yet.
              </p>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-ssc-purple" onClick={resetForm}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Officer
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
        title="Delete Officer"
        description="Are you sure you want to delete this officer? This action cannot be undone."
      />
    </div>
  );
}

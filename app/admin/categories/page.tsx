"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useToast } from "@/hooks/use-toast"

type Category = {
  id: string
  name: string
  slug: string
  sortOrder: number
  active: boolean
}

type GroupedCategories = Record<string, Category[]>

const SECTION_ORDER = [
  "local places",
  "community", 
  "buy/sell/trade",
  "automotive",
  "musician",
  "rentals",
  "real estate",
  "dating",
  "services",
  "jobs",
]

export default function AdminCategoriesPage() {
  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [categories, setCategories] = useState<GroupedCategories>({})
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState({ name: "", slug: "" })
  const [showAddForm, setShowAddForm] = useState(false)
  const [newCategory, setNewCategory] = useState({ section: "", name: "", slug: "" })

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/")
      return
    }
    fetchCategories()
  }, [user, router])

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/admin/categories")
      if (res.ok) {
        const data = await res.json()
        setCategories(data.categories || {})
      }
    } catch (error) {
      console.error("Failed to fetch categories:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (cat: Category) => {
    setEditingId(cat.id)
    setEditForm({ name: cat.name, slug: cat.slug })
  }

  const handleSave = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/categories/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      })
      if (res.ok) {
        toast({ title: "Success", description: "Category updated" })
        setEditingId(null)
        fetchCategories()
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to update category", variant: "destructive" })
    }
  }

  const handleToggleActive = async (id: string, currentActive: boolean) => {
    try {
      const res = await fetch(`/api/admin/categories/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: !currentActive }),
      })
      if (res.ok) {
        fetchCategories()
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to toggle category", variant: "destructive" })
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category?")) return
    try {
      const res = await fetch(`/api/admin/categories/${id}`, { method: "DELETE" })
      if (res.ok) {
        toast({ title: "Success", description: "Category deleted" })
        fetchCategories()
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to delete category", variant: "destructive" })
    }
  }

  const handleAddCategory = async () => {
    if (!newCategory.section || !newCategory.name || !newCategory.slug) {
      toast({ title: "Error", description: "All fields are required", variant: "destructive" })
      return
    }
    try {
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCategory),
      })
      if (res.ok) {
        toast({ title: "Success", description: "Category added" })
        setNewCategory({ section: "", name: "", slug: "" })
        setShowAddForm(false)
        fetchCategories()
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to add category", variant: "destructive" })
    }
  }

  const generateSlug = (name: string) => {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
  }

  if (loading) {
    return <div className="container mx-auto px-4 py-8 text-center">Loading...</div>
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Manage Categories</h1>
            <p className="text-muted-foreground">Add, edit, or remove ad categories</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => router.push("/admin")} className="border-primary">
              Back to Admin
            </Button>
            <Button onClick={() => setShowAddForm(!showAddForm)} className="bg-primary text-primary-foreground">
              {showAddForm ? "Cancel" : "Add Category"}
            </Button>
          </div>
        </div>

        {showAddForm && (
          <Card className="border-primary mb-6">
            <CardHeader>
              <CardTitle>Add New Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <Label>Section</Label>
                  <select
                    value={newCategory.section}
                    onChange={(e) => setNewCategory({ ...newCategory, section: e.target.value })}
                    className="w-full px-3 py-2 border border-primary rounded text-sm"
                  >
                    <option value="">Select section...</option>
                    {SECTION_ORDER.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label>Name</Label>
                  <Input
                    value={newCategory.name}
                    onChange={(e) => setNewCategory({ 
                      ...newCategory, 
                      name: e.target.value,
                      slug: generateSlug(e.target.value)
                    })}
                    placeholder="e.g. appliances"
                    className="border-primary"
                  />
                </div>
                <div>
                  <Label>Slug (URL)</Label>
                  <Input
                    value={newCategory.slug}
                    onChange={(e) => setNewCategory({ ...newCategory, slug: e.target.value })}
                    placeholder="e.g. appliances"
                    className="border-primary"
                  />
                </div>
                <div className="flex items-end">
                  <Button onClick={handleAddCategory} className="w-full bg-primary text-primary-foreground">
                    Add
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-6">
          {SECTION_ORDER.map((section) => {
            const sectionCategories = categories[section] || []
            if (sectionCategories.length === 0 && !showAddForm) return null
            
            return (
              <Card key={section} className="border-primary">
                <CardHeader className="py-3">
                  <CardTitle className="capitalize text-lg">{section}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[40%]">Name</TableHead>
                        <TableHead className="w-[30%]">Slug</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sectionCategories.map((cat) => (
                        <TableRow key={cat.id}>
                          <TableCell>
                            {editingId === cat.id ? (
                              <Input
                                value={editForm.name}
                                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                className="border-primary h-8"
                              />
                            ) : (
                              <span className={!cat.active ? "text-muted-foreground line-through" : ""}>
                                {cat.name}
                              </span>
                            )}
                          </TableCell>
                          <TableCell>
                            {editingId === cat.id ? (
                              <Input
                                value={editForm.slug}
                                onChange={(e) => setEditForm({ ...editForm, slug: e.target.value })}
                                className="border-primary h-8 font-mono text-xs"
                              />
                            ) : (
                              <code className="text-xs bg-muted px-1 py-0.5 rounded">{cat.slug}</code>
                            )}
                          </TableCell>
                          <TableCell>
                            <Badge variant={cat.active ? "default" : "secondary"}>
                              {cat.active ? "Active" : "Hidden"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              {editingId === cat.id ? (
                                <>
                                  <Button size="sm" onClick={() => handleSave(cat.id)} className="h-7 px-2 bg-green-600 text-white">
                                    Save
                                  </Button>
                                  <Button size="sm" variant="outline" onClick={() => setEditingId(null)} className="h-7 px-2">
                                    Cancel
                                  </Button>
                                </>
                              ) : (
                                <>
                                  <Button size="sm" variant="outline" onClick={() => handleEdit(cat)} className="h-7 px-2 border-primary">
                                    Edit
                                  </Button>
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    onClick={() => handleToggleActive(cat.id, cat.active)}
                                    className="h-7 px-2"
                                  >
                                    {cat.active ? "Hide" : "Show"}
                                  </Button>
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    onClick={() => handleDelete(cat.id)}
                                    className="h-7 px-2 border-destructive text-destructive hover:bg-destructive/10"
                                  >
                                    Del
                                  </Button>
                                </>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                      {sectionCategories.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center text-muted-foreground py-4">
                            No categories in this section
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}

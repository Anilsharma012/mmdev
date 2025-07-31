import { useState, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  Settings,
  Globe,
  Save,
  X,
  ChevronDown,
} from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible";

interface FooterLink {
  _id?: string;
  title: string;
  url: string;
  section: string;
  order: number;
  isActive: boolean;
  isExternal: boolean;
  createdAt?: string;
  updatedAt?: string;
}

interface FooterSection {
  id: string;
  name: string;
  title: string;
  isActive: boolean;
  order: number;
}

export default function FooterManagement() {
  const { token } = useAuth();
  const [footerLinks, setFooterLinks] = useState<FooterLink[]>([]);
  const [footerSections, setFooterSections] = useState<FooterSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingLink, setEditingLink] = useState<FooterLink | null>(null);
  const [formData, setFormData] = useState<Partial<FooterLink>>({
    title: "",
    url: "",
    section: "",
    order: 0,
    isActive: true,
    isExternal: false,
  });

  // Default footer sections
  const defaultSections: FooterSection[] = [
    { id: "company", name: "company", title: "Company Info", isActive: true, order: 1 },
    { id: "locations", name: "locations", title: "Popular Locations", isActive: true, order: 2 },
    { id: "quick_links", name: "quick_links", title: "Quick Links", isActive: true, order: 3 },
    { id: "legal", name: "legal", title: "Legal Pages", isActive: true, order: 4 },
  ];

  useEffect(() => {
    setFooterSections(defaultSections);
    fetchFooterLinks();
  }, [token]);

  const fetchFooterLinks = async () => {
    try {
      setLoading(true);
      setError("");

      // For now, we'll use static data since we don't have a dedicated footer_links API
      // This would normally fetch from /api/admin/footer-links
      const staticLinks: FooterLink[] = [
        {
          _id: "1",
          title: "About Us",
          url: "/about-us",
          section: "quick_links",
          order: 1,
          isActive: true,
          isExternal: false,
        },
        {
          _id: "2", 
          title: "Contact Us",
          url: "/contact-us",
          section: "quick_links",
          order: 2,
          isActive: true,
          isExternal: false,
        },
        {
          _id: "3",
          title: "Privacy Policy",
          url: "/privacy-policy",
          section: "legal",
          order: 1,
          isActive: true,
          isExternal: false,
        },
        {
          _id: "4",
          title: "Terms & Conditions",
          url: "/terms-conditions",
          section: "legal",
          order: 2,
          isActive: true,
          isExternal: false,
        },
        {
          _id: "5",
          title: "Kolkata",
          url: "/properties?location=kolkata",
          section: "locations",
          order: 1,
          isActive: true,
          isExternal: false,
        },
        {
          _id: "6",
          title: "Mumbai",
          url: "/properties?location=mumbai",
          section: "locations",
          order: 2,
          isActive: true,
          isExternal: false,
        }
      ];

      setFooterLinks(staticLinks);
    } catch (error) {
      console.error("Error fetching footer links:", error);
      setError("Failed to fetch footer links");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.url || !formData.section) {
      setError("Please fill in all required fields");
      return;
    }

    try {
      setError("");
      
      // For demo purposes, we'll add to local state
      // In real implementation, this would POST to /api/admin/footer-links
      const newLink: FooterLink = {
        _id: Date.now().toString(),
        title: formData.title!,
        url: formData.url!,
        section: formData.section!,
        order: formData.order || footerLinks.filter(l => l.section === formData.section).length + 1,
        isActive: formData.isActive ?? true,
        isExternal: formData.isExternal ?? false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      if (editingLink) {
        // Update existing link
        setFooterLinks(footerLinks.map(link => 
          link._id === editingLink._id ? { ...newLink, _id: editingLink._id } : link
        ));
      } else {
        // Add new link
        setFooterLinks([...footerLinks, newLink]);
      }

      // Reset form
      setFormData({
        title: "",
        url: "",
        section: "",
        order: 0,
        isActive: true,
        isExternal: false,
      });
      setEditingLink(null);
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Error saving footer link:", error);
      setError("Failed to save footer link");
    }
  };

  const handleEdit = (link: FooterLink) => {
    setEditingLink(link);
    setFormData(link);
    setIsDialogOpen(true);
  };

  const handleDelete = async (linkId: string) => {
    if (!confirm("Are you sure you want to delete this footer link?")) return;

    try {
      // In real implementation, this would DELETE to /api/admin/footer-links/:id
      setFooterLinks(footerLinks.filter(link => link._id !== linkId));
    } catch (error) {
      console.error("Error deleting footer link:", error);
      setError("Failed to delete footer link");
    }
  };

  const getSectionName = (sectionId: string) => {
    const section = footerSections.find(s => s.id === sectionId);
    return section ? section.title : sectionId;
  };

  const getLinksBySection = (sectionId: string) => {
    return footerLinks
      .filter(link => link.section === sectionId)
      .sort((a, b) => a.order - b.order);
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin w-8 h-8 border-2 border-[#C70000] border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-gray-600">Loading footer management...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-700">{error}</p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setError("")}
            className="mt-2"
          >
            Dismiss
          </Button>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-gray-900">Footer Management</h3>
          <p className="text-gray-600">Manage footer links and sections for your website</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              className="bg-[#C70000] hover:bg-[#A60000]"
              onClick={() => {
                setEditingLink(null);
                setFormData({
                  title: "",
                  url: "",
                  section: "",
                  order: 0,
                  isActive: true,
                  isExternal: false,
                });
              }}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Footer Link
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingLink ? "Edit Footer Link" : "Add New Footer Link"}
              </DialogTitle>
              <DialogDescription>
                {editingLink 
                  ? "Update the footer link details below."
                  : "Add a new link to your website footer. Choose the appropriate section for better organization."
                }
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Link Title *</label>
                <Input
                  value={formData.title || ""}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., About Us, Contact"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">URL *</label>
                <Input
                  value={formData.url || ""}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  placeholder="e.g., /about-us, https://example.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Footer Section *</label>
                <Select 
                  value={formData.section || ""} 
                  onValueChange={(value) => setFormData({ ...formData, section: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select footer section" />
                  </SelectTrigger>
                  <SelectContent>
                    {footerSections.map((section) => (
                      <SelectItem key={section.id} value={section.id}>
                        {section.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Display Order</label>
                <Input
                  type="number"
                  value={formData.order || 0}
                  onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                  placeholder="1"
                  min="0"
                />
              </div>
              <div className="flex items-center space-x-4">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={formData.isActive ?? true}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="rounded border-gray-300"
                  />
                  <span className="text-sm">Active</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={formData.isExternal ?? false}
                    onChange={(e) => setFormData({ ...formData, isExternal: e.target.checked })}
                    className="rounded border-gray-300"
                  />
                  <span className="text-sm">External Link</span>
                </label>
              </div>
            </form>
            <DialogFooter>
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setIsDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="bg-[#C70000] hover:bg-[#A60000]"
                onClick={handleSubmit}
              >
                <Save className="h-4 w-4 mr-2" />
                {editingLink ? "Update" : "Add"} Link
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Footer Sections */}
      <div className="space-y-4">
        {footerSections.map((section) => {
          const sectionLinks = getLinksBySection(section.id);
          return (
            <Card key={section.id}>
              <Collapsible defaultOpen>
                <CardHeader className="pb-3">
                  <CollapsibleTrigger className="flex items-center justify-between w-full">
                    <div className="flex items-center space-x-3">
                      <CardTitle className="text-lg">{section.title}</CardTitle>
                      <Badge variant="outline" className="text-xs">
                        {sectionLinks.length} links
                      </Badge>
                    </div>
                    <ChevronDown className="h-4 w-4" />
                  </CollapsibleTrigger>
                </CardHeader>
                <CollapsibleContent>
                  <CardContent className="pt-0">
                    {sectionLinks.length > 0 ? (
                      <div className="space-y-2">
                        {sectionLinks.map((link) => (
                          <div 
                            key={link._id} 
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                          >
                            <div className="flex items-center space-x-3">
                              <div className="flex items-center space-x-2">
                                {link.isExternal && (
                                  <Globe className="h-4 w-4 text-blue-500" />
                                )}
                                <span className="font-medium">{link.title}</span>
                              </div>
                              <Badge 
                                variant={link.isActive ? "default" : "secondary"}
                                className="text-xs"
                              >
                                {link.isActive ? "Active" : "Inactive"}
                              </Badge>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleEdit(link)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleDelete(link._id!)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <Globe className="h-12 w-12 mx-auto mb-3 opacity-50" />
                        <p>No links in this section yet</p>
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-2"
                          onClick={() => {
                            setFormData({ ...formData, section: section.id });
                            setIsDialogOpen(true);
                          }}
                        >
                          Add First Link
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>
          );
        })}
      </div>

      {/* Footer Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Eye className="h-5 w-5 text-blue-500" />
            <span>Footer Preview</span>
          </CardTitle>
          <CardDescription>
            This is how your footer will appear on the website
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-[#1e40af] text-white p-6 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {footerSections.filter(s => s.isActive).map((section) => {
                const sectionLinks = getLinksBySection(section.id).filter(l => l.isActive);
                if (sectionLinks.length === 0 && section.id !== 'company') return null;
                
                return (
                  <div key={section.id} className="space-y-3">
                    <h3 className="text-lg font-semibold">{section.title.toUpperCase()}</h3>
                    {section.id === 'company' ? (
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                            <span className="text-[#1e40af] font-bold text-lg">P</span>
                          </div>
                          <span className="text-xl font-bold">POSTTRR</span>
                        </div>
                        <p className="text-blue-100 text-sm">
                          Share your unique properties, boost your sales online and connect with verified buyers.
                        </p>
                      </div>
                    ) : (
                      <ul className="space-y-2">
                        {sectionLinks.map((link) => (
                          <li key={link._id}>
                            <a 
                              href={link.url}
                              className="text-blue-100 hover:text-white transition-colors text-sm flex items-center"
                              target={link.isExternal ? "_blank" : "_self"}
                              rel={link.isExternal ? "noopener noreferrer" : ""}
                            >
                              {link.title}
                              {link.isExternal && (
                                <Globe className="h-3 w-3 ml-1" />
                              )}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

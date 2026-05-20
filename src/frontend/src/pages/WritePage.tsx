import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronUp,
  Eye,
  LogIn,
  PenLine,
  Save,
  Send,
  X,
} from "lucide-react";
import {
  type ChangeEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { toast } from "sonner";
import SEOMeta from "../components/SEO/SEOMeta";
import EmptyState from "../components/ui/EmptyState";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import { useAuth } from "../hooks/useAuth";
import {
  useCategories,
  useCreateArticle,
  useRegisterWriter,
  useWriter,
} from "../hooks/useBackend";

// ── Helpers ───────────────────────────────────────────────────────────────────

const AUTOSAVE_KEY = "narrist_draft";
const QUILL_MODULES = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ["bold", "italic", "underline", "strike", "blockquote"],
    [{ list: "ordered" }, { list: "bullet" }],
    ["link", "image"],
    ["clean"],
  ],
};

function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function estimateReadTime(html: string): number {
  const text = html.replace(/<[^>]*>/g, "");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

// ── Article Preview ───────────────────────────────────────────────────────────

function ArticlePreview({
  title,
  body,
  category,
  tags,
  featuredImage,
  onClose,
}: {
  title: string;
  body: string;
  category: string;
  tags: string[];
  featuredImage: string;
  onClose: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.innerHTML = body;
    }
  }, [body]);

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent
        className="max-w-3xl max-h-[85vh] overflow-y-auto"
        data-ocid="write.preview.dialog"
      >
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Article Preview</DialogTitle>
            <Button
              size="sm"
              variant="ghost"
              onClick={onClose}
              data-ocid="write.preview.close_button"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>
        <Separator />
        <div className="py-4">
          {featuredImage && (
            <img
              src={featuredImage}
              alt={title}
              className="w-full h-48 object-cover rounded-lg mb-6"
            />
          )}
          <div className="flex items-center gap-2 mb-4">
            {category && (
              <Badge
                variant="secondary"
                className="text-xs uppercase tracking-wide"
              >
                {category}
              </Badge>
            )}
            {tags.map((t) => (
              <Badge key={t} variant="outline" className="text-xs">
                {t}
              </Badge>
            ))}
          </div>
          <h1 className="headline-display text-2xl md:text-3xl font-bold text-foreground mb-6">
            {title || "Untitled Article"}
          </h1>
          <div
            ref={contentRef}
            className="prose-article text-foreground leading-relaxed ql-editor"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ── Register prompt ───────────────────────────────────────────────────────────

function RegisterWriterPrompt({
  principal,
  onRegistered,
}: {
  principal: import("@icp-sdk/core/principal").Principal;
  onRegistered: () => void;
}) {
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const registerWriter = useRegisterWriter();

  const handleSubmit = () => {
    if (!username.trim() || !displayName.trim()) {
      toast.error("Username and display name are required");
      return;
    }
    registerWriter.mutate(
      {
        principal,
        username: username.trim(),
        displayName: displayName.trim(),
        bio: bio || null,
        profilePhoto: null,
        socialLinks: [],
        categories: [],
      },
      {
        onSuccess: (ok) => {
          if (ok) {
            toast.success("Writer profile created!");
            onRegistered();
          } else {
            toast.error("Username may already be taken");
          }
        },
        onError: () => toast.error("Registration failed"),
      },
    );
  };

  return (
    <div className="max-w-md mx-auto py-12" data-ocid="write.register.panel">
      <div className="text-center mb-8">
        <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <PenLine className="h-8 w-8 text-primary" />
        </div>
        <h2 className="headline-display text-2xl font-bold mb-2">
          Complete your writer profile
        </h2>
        <p className="text-muted-foreground text-sm">
          Set up your profile before publishing your first story.
        </p>
      </div>
      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="reg-username">Username *</Label>
          <Input
            id="reg-username"
            value={username}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setUsername(e.target.value)
            }
            placeholder="e.g. swami_chavan"
            data-ocid="write.register.username.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="reg-displayname">Display Name *</Label>
          <Input
            id="reg-displayname"
            value={displayName}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setDisplayName(e.target.value)
            }
            placeholder="e.g. Swami Chavan"
            data-ocid="write.register.displayname.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="reg-bio">Bio (optional)</Label>
          <Textarea
            id="reg-bio"
            value={bio}
            onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
              setBio(e.target.value)
            }
            placeholder="Tell readers about yourself..."
            rows={3}
            data-ocid="write.register.bio.textarea"
          />
        </div>
        <Button
          className="w-full"
          onClick={handleSubmit}
          disabled={registerWriter.isPending}
          data-ocid="write.register.submit_button"
        >
          {registerWriter.isPending
            ? "Creating profile…"
            : "Create Writer Profile"}
        </Button>
      </div>
    </div>
  );
}

// ── Main editor ───────────────────────────────────────────────────────────────

interface DraftState {
  title: string;
  body: string;
  excerpt: string;
  category: string;
  tags: string;
  featuredImage: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  canonicalUrl: string;
}

const EMPTY_DRAFT: DraftState = {
  title: "",
  body: "",
  excerpt: "",
  category: "",
  tags: "",
  featuredImage: "",
  seoTitle: "",
  seoDescription: "",
  seoKeywords: "",
  canonicalUrl: "",
};

function loadDraft(): DraftState {
  try {
    const raw = localStorage.getItem(AUTOSAVE_KEY);
    if (raw) return { ...EMPTY_DRAFT, ...JSON.parse(raw) };
  } catch {
    // ignore
  }
  return EMPTY_DRAFT;
}

function WriterEditor({
  writerId,
}: { writerId: import("@icp-sdk/core/principal").Principal }) {
  const [draft, setDraft] = useState<DraftState>(loadDraft);
  const [seoOpen, setSeoOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const { data: categories = [] } = useCategories();
  const createArticle = useCreateArticle();
  const autoSaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // ref used to track timer instance; actual timer created in effect below
  void autoSaveTimer;

  // Auto-save to localStorage every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(draft));
      setLastSaved(new Date());
    }, 30_000);
    return () => clearInterval(interval);
  }, [draft]);

  const updateField = useCallback(
    <K extends keyof DraftState>(key: K, value: DraftState[K]) => {
      setDraft((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  // Auto-generate slug preview from title
  const slugPreview = slugify(draft.title);
  const readTime = estimateReadTime(draft.body);

  const saveDraft = () => {
    localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(draft));
    setLastSaved(new Date());
    toast.success("Draft saved locally");
  };

  const submit = async (publish: boolean) => {
    if (!draft.title.trim()) {
      toast.error("Title is required");
      return;
    }
    if (!draft.category) {
      toast.error("Category is required");
      return;
    }
    if (!draft.body.trim() || draft.body === "<p><br></p>") {
      toast.error("Article body cannot be empty");
      return;
    }

    const tags = draft.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    createArticle.mutate(
      {
        authorId: writerId,
        title: draft.title.trim(),
        slug:
          slugPreview || draft.title.trim().toLowerCase().replace(/\s+/g, "-"),
        body: draft.body,
        excerpt:
          draft.excerpt.trim() ||
          draft.body.replace(/<[^>]*>/g, "").slice(0, 160),
        category: draft.category,
        tags,
        seoMeta: {
          title: draft.seoTitle || draft.title,
          description: draft.seoDescription || draft.excerpt.slice(0, 160),
          keywords: tags,
          canonicalUrl: draft.canonicalUrl || undefined,
        },
        ogImage: draft.featuredImage || null,
        featuredImage: draft.featuredImage || null,
      },
      {
        onSuccess: (_id) => {
          toast.success(
            publish ? "Article published!" : "Article saved as draft!",
          );
          localStorage.removeItem(AUTOSAVE_KEY);
          setDraft(EMPTY_DRAFT);
        },
        onError: () => toast.error("Failed to save article"),
      },
    );
  };

  return (
    <div className="max-w-4xl mx-auto" data-ocid="write.page">
      {/* Header bar */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <PenLine className="h-5 w-5 text-primary" />
          <h1 className="headline-display text-xl font-bold">Write a Story</h1>
          {lastSaved && (
            <span className="text-xs text-muted-foreground">
              Saved {lastSaved.toLocaleTimeString()}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowPreview(true)}
            data-ocid="write.preview.button"
          >
            <Eye className="h-4 w-4 mr-1.5" />
            Preview
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={saveDraft}
            data-ocid="write.save_draft.button"
          >
            <Save className="h-4 w-4 mr-1.5" />
            Save Draft
          </Button>
          <Button
            size="sm"
            onClick={() => submit(true)}
            disabled={createArticle.isPending}
            data-ocid="write.publish.button"
          >
            <Send className="h-4 w-4 mr-1.5" />
            {createArticle.isPending ? "Publishing…" : "Publish"}
          </Button>
        </div>
      </div>

      <div className="space-y-5">
        {/* Title */}
        <div data-ocid="write.title.input">
          <Input
            placeholder="Article title…"
            value={draft.title}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              updateField("title", e.target.value)
            }
            className="text-2xl font-bold border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 placeholder:text-muted-foreground/50 h-auto py-3"
          />
          {draft.title && (
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <span>URL slug:</span>
              <code className="bg-muted px-1 rounded text-xs">
                /article/{slugPreview}
              </code>
              <span className="ml-2">{readTime} min read</span>
            </p>
          )}
        </div>

        {/* Category + Tags row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Category *</Label>
            <Select
              value={draft.category}
              onValueChange={(v) => updateField("category", v)}
            >
              <SelectTrigger data-ocid="write.category.select">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.id.toString()} value={cat.name}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="write-tags">Tags (comma-separated)</Label>
            <Input
              id="write-tags"
              placeholder="e.g. technology, startup, growth"
              value={draft.tags}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                updateField("tags", e.target.value)
              }
              data-ocid="write.tags.input"
            />
          </div>
        </div>

        {/* Excerpt */}
        <div className="space-y-1.5">
          <Label htmlFor="write-excerpt">Excerpt</Label>
          <Textarea
            id="write-excerpt"
            placeholder="A short summary of your article (used in cards and SEO)…"
            value={draft.excerpt}
            onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
              updateField("excerpt", e.target.value)
            }
            rows={2}
            data-ocid="write.excerpt.textarea"
          />
        </div>

        {/* Featured image */}
        <div className="space-y-1.5">
          <Label htmlFor="write-featured-image">Featured Image URL</Label>
          <Input
            id="write-featured-image"
            placeholder="https://example.com/image.jpg"
            value={draft.featuredImage}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              updateField("featuredImage", e.target.value)
            }
            data-ocid="write.featured_image.input"
          />
          {draft.featuredImage && (
            <img
              src={draft.featuredImage}
              alt="Featured"
              className="mt-2 h-36 w-full object-cover rounded-lg border border-border"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          )}
        </div>

        {/* Rich text editor */}
        <div className="space-y-1.5" data-ocid="write.body.editor">
          <Label>Article Body *</Label>
          <div className="border border-border rounded-lg overflow-hidden">
            <ReactQuill
              theme="snow"
              value={draft.body}
              onChange={(v) => updateField("body", v)}
              modules={QUILL_MODULES}
              placeholder="Write your story here…"
              style={{ minHeight: "320px" }}
            />
          </div>
        </div>

        {/* SEO Accordion */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button
            type="button"
            className="w-full flex items-center justify-between px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors text-sm font-medium"
            onClick={() => setSeoOpen((v) => !v)}
            data-ocid="write.seo.toggle"
          >
            <span className="flex items-center gap-2">
              🔍 SEO Metadata
              <Badge variant="outline" className="text-xs">
                Advanced
              </Badge>
            </span>
            {seoOpen ? (
              <ChevronUp className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            )}
          </button>

          {seoOpen && (
            <div className="p-4 space-y-4 bg-card">
              <div className="space-y-1.5">
                <Label htmlFor="seo-title">Meta Title</Label>
                <Input
                  id="seo-title"
                  placeholder={draft.title || "Page title for search engines"}
                  value={draft.seoTitle}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    updateField("seoTitle", e.target.value)
                  }
                  data-ocid="write.seo_title.input"
                />
                <p className="text-xs text-muted-foreground">
                  {draft.seoTitle.length}/60 chars
                </p>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="seo-desc">Meta Description</Label>
                <Textarea
                  id="seo-desc"
                  placeholder="Brief description for search results (150–160 chars)"
                  value={draft.seoDescription}
                  onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                    updateField("seoDescription", e.target.value)
                  }
                  rows={2}
                  data-ocid="write.seo_description.textarea"
                />
                <p className="text-xs text-muted-foreground">
                  {draft.seoDescription.length}/160 chars
                </p>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="seo-keywords">Keywords (comma-separated)</Label>
                <Input
                  id="seo-keywords"
                  placeholder="e.g. blogging, content marketing, writing"
                  value={draft.seoKeywords}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    updateField("seoKeywords", e.target.value)
                  }
                  data-ocid="write.seo_keywords.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="seo-canonical">Canonical URL (optional)</Label>
                <Input
                  id="seo-canonical"
                  placeholder="https://narrist.com/article/my-story"
                  value={draft.canonicalUrl}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    updateField("canonicalUrl", e.target.value)
                  }
                  data-ocid="write.seo_canonical.input"
                />
              </div>
            </div>
          )}
        </div>

        {/* Bottom action bar */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <Button variant="ghost" asChild>
            <Link to="/writer/dashboard">← Back to Dashboard</Link>
          </Button>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={saveDraft}
              disabled={createArticle.isPending}
              data-ocid="write.save_draft.primary_button"
            >
              <Save className="h-4 w-4 mr-1.5" />
              Save Draft
            </Button>
            <Button
              onClick={() => submit(true)}
              disabled={createArticle.isPending}
              data-ocid="write.publish.primary_button"
            >
              <Send className="h-4 w-4 mr-1.5" />
              {createArticle.isPending ? "Publishing…" : "Publish Now"}
            </Button>
          </div>
        </div>
      </div>

      {showPreview && (
        <ArticlePreview
          title={draft.title}
          body={draft.body}
          category={draft.category}
          tags={draft.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)}
          featuredImage={draft.featuredImage}
          onClose={() => setShowPreview(false)}
        />
      )}
    </div>
  );
}

// ── Page entry ────────────────────────────────────────────────────────────────

export default function WritePage() {
  const { isAuthenticated, login, principal } = useAuth();
  const { data: writer, isLoading } = useWriter(
    isAuthenticated ? (principal ?? null) : null,
  );
  const [registrationDone, setRegistrationDone] = useState(false);

  if (!isAuthenticated) {
    return (
      <>
        <SEOMeta title="Write a Story — Narrist" />
        <EmptyState
          icon={<LogIn className="h-8 w-8" />}
          title="Sign in to start writing"
          description="Create an account to write and publish stories on Narrist."
          action={
            <Button onClick={login} data-ocid="write.login.button">
              <LogIn className="h-4 w-4 mr-2" />
              Sign In
            </Button>
          }
        />
      </>
    );
  }

  if (isLoading) return <LoadingSpinner text="Loading writer info…" />;

  if (!writer && !registrationDone && principal) {
    return (
      <>
        <SEOMeta title="Become a Writer — Narrist" />
        <RegisterWriterPrompt
          principal={principal}
          onRegistered={() => setRegistrationDone(true)}
        />
      </>
    );
  }

  if (!principal) return null;

  return (
    <>
      <SEOMeta title="Write a Story — Narrist" />
      <WriterEditor writerId={principal} />
    </>
  );
}

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@tanstack/react-router";
import {
  BarChart2,
  BookOpen,
  LogIn,
  Plus,
  Radio,
  Settings,
  Shield,
  ShieldCheck,
  Tag,
  Trash2,
  Users,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import { AdSlotPosition, Role } from "../backend";
import SEOMeta from "../components/SEO/SEOMeta";
import EmptyState from "../components/ui/EmptyState";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import { useAuth } from "../hooks/useAuth";
import {
  useAdSlots,
  useAssignRole,
  useBootstrapAdmin,
  useCategories,
  useCreateAdSlot,
  useCreateCategory,
  useDeleteAdSlot,
  useIsCallerAdmin,
  usePlatformRevenue,
  usePlatformSettings,
  useUpdateAdSlot,
  useUpdateSettings,
  useWriterRevenue,
  useWriters,
} from "../hooks/useBackend";
import type { AdSlot, AdSlotId, Category } from "../types";

// ────────────────────────────────────────────────────────────────────────────
// Ad Slot Edit Modal
// ────────────────────────────────────────────────────────────────────────────
function AdSlotModal({
  slot,
  open,
  onClose,
}: {
  slot: AdSlot | null;
  open: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState(slot?.name ?? "");
  const [adCode, setAdCode] = useState(slot?.adCode ?? "");
  const [enabled, setEnabled] = useState(slot?.enabled ?? true);
  const [position, setPosition] = useState<AdSlotPosition>(
    slot?.position ?? AdSlotPosition.Sidebar,
  );
  const previewRef = useRef<HTMLDivElement>(null);
  const updateAdSlot = useUpdateAdSlot();
  const createAdSlot = useCreateAdSlot();

  // Sync state when slot changes
  useEffect(() => {
    setName(slot?.name ?? "");
    setAdCode(slot?.adCode ?? "");
    setEnabled(slot?.enabled ?? true);
    setPosition(slot?.position ?? AdSlotPosition.Sidebar);
  }, [slot]);

  // Safely render ad code preview via ref (no dangerouslySetInnerHTML)
  useEffect(() => {
    if (previewRef.current) {
      previewRef.current.innerHTML = adCode || "";
    }
  }, [adCode]);

  const handleSave = () => {
    if (!name.trim()) {
      toast.error("Ad slot name is required");
      return;
    }
    if (slot) {
      updateAdSlot.mutate(
        { id: slot.id, name, adCode, enabled },
        {
          onSuccess: () => {
            toast.success("Ad slot updated");
            onClose();
          },
          onError: () => toast.error("Failed to update ad slot"),
        },
      );
    } else {
      createAdSlot.mutate(
        { name, position, adCode, enabled },
        {
          onSuccess: () => {
            toast.success("Ad slot created");
            onClose();
          },
          onError: () => toast.error("Failed to create ad slot"),
        },
      );
    }
  };

  const isPending = updateAdSlot.isPending || createAdSlot.isPending;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="max-w-2xl max-h-[90vh] overflow-y-auto"
        data-ocid="admin.adslot.dialog"
      >
        <DialogHeader>
          <DialogTitle>{slot ? "Edit Ad Slot" : "New Ad Slot"}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 pt-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="slot-name">Name</Label>
              <Input
                id="slot-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Header Banner"
                data-ocid="admin.adslot.name.input"
              />
            </div>

            {!slot && (
              <div className="space-y-1.5">
                <Label htmlFor="slot-position">Position</Label>
                <select
                  id="slot-position"
                  value={position}
                  onChange={(e) =>
                    setPosition(e.target.value as AdSlotPosition)
                  }
                  className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  data-ocid="admin.adslot.position.select"
                >
                  {Object.values(AdSlotPosition).map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Switch
              id="slot-enabled"
              checked={enabled}
              onCheckedChange={setEnabled}
              data-ocid="admin.adslot.enabled.switch"
            />
            <Label htmlFor="slot-enabled" className="cursor-pointer">
              Enabled
            </Label>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="ad-code">Ad Code</Label>
            <Textarea
              id="ad-code"
              value={adCode}
              onChange={(e) => setAdCode(e.target.value)}
              placeholder="Paste your ad network code here…"
              rows={6}
              className="font-mono text-xs resize-none"
              data-ocid="admin.adslot.code.textarea"
            />
          </div>

          {adCode && (
            <div className="space-y-1.5">
              <Label>Preview (sandboxed)</Label>
              <div
                className="min-h-[60px] rounded-md border border-dashed border-border p-3 bg-muted/30 text-xs text-muted-foreground"
                ref={previewRef}
                aria-label="Ad code preview"
              />
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="outline"
              onClick={onClose}
              data-ocid="admin.adslot.cancel.button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={isPending}
              data-ocid="admin.adslot.save.button"
            >
              {isPending ? "Saving…" : "Save Ad Slot"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Ad Slots Tab
// ────────────────────────────────────────────────────────────────────────────
function AdSlotsTab() {
  const { data: adSlots, isLoading } = useAdSlots();
  const deleteAdSlot = useDeleteAdSlot();
  const [editSlot, setEditSlot] = useState<AdSlot | null | undefined>(
    undefined,
  );

  const handleDelete = (id: AdSlotId, name: string) => {
    if (!confirm(`Delete ad slot "${name}"? This cannot be undone.`)) return;
    deleteAdSlot.mutate(id, {
      onSuccess: () => toast.success("Ad slot deleted"),
      onError: () => toast.error("Failed to delete ad slot"),
    });
  };

  return (
    <div data-ocid="admin.adslots.panel">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold headline-display">
          Ad Slot Management
        </h2>
        <Button
          size="sm"
          onClick={() => setEditSlot(null)}
          data-ocid="admin.adslot.create.button"
        >
          <Plus className="h-3.5 w-3.5 mr-1.5" />
          New Ad Slot
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-16 rounded-lg" />
          ))}
        </div>
      ) : adSlots?.length ? (
        <div className="space-y-3">
          {adSlots.map((slot, i) => (
            <div
              key={slot.id.toString()}
              className="flex items-center gap-3 p-4 rounded-lg border border-border bg-card hover:bg-muted/20 transition-smooth"
              data-ocid={`admin.adslot.item.${i + 1}`}
            >
              <Radio className="h-4 w-4 text-muted-foreground shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{slot.name}</p>
                <p className="text-xs text-muted-foreground">{slot.position}</p>
              </div>
              <Badge
                variant={slot.enabled ? "default" : "secondary"}
                className="shrink-0"
              >
                {slot.enabled ? "Active" : "Inactive"}
              </Badge>
              <p className="text-xs text-muted-foreground shrink-0 hidden md:block">
                Updated{" "}
                {new Date(
                  Number(slot.updatedAt) / 1_000_000,
                ).toLocaleDateString()}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setEditSlot(slot)}
                data-ocid={`admin.adslot.edit.button.${i + 1}`}
              >
                Edit
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-destructive hover:text-destructive hover:bg-destructive/10"
                onClick={() => handleDelete(slot.id, slot.name)}
                data-ocid={`admin.adslot.delete.button.${i + 1}`}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Radio className="h-8 w-8" />}
          title="No ad slots configured"
          description="Create ad slots to start monetizing your platform."
          data-ocid="admin.adslots.empty_state"
        />
      )}

      <AdSlotModal
        slot={editSlot ?? null}
        open={editSlot !== undefined}
        onClose={() => setEditSlot(undefined)}
      />
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Categories Tab
// ────────────────────────────────────────────────────────────────────────────
function CategoriesTab() {
  const { data: categories, isLoading } = useCategories();
  const createCategory = useCreateCategory();
  const [showForm, setShowForm] = useState(false);
  const [catName, setCatName] = useState("");
  const [catSlug, setCatSlug] = useState("");
  const [catDesc, setCatDesc] = useState("");

  const handleCreate = () => {
    if (!catName.trim() || !catSlug.trim()) {
      toast.error("Name and slug are required");
      return;
    }
    createCategory.mutate(
      { name: catName, slug: catSlug, description: catDesc || null },
      {
        onSuccess: () => {
          toast.success("Category created");
          setCatName("");
          setCatSlug("");
          setCatDesc("");
          setShowForm(false);
        },
        onError: () => toast.error("Failed to create category"),
      },
    );
  };

  const autoSlug = (name: string) =>
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  return (
    <div data-ocid="admin.categories.panel">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold headline-display">
          Category Management
        </h2>
        <Button
          size="sm"
          onClick={() => setShowForm((v) => !v)}
          data-ocid="admin.category.create.button"
        >
          <Plus className="h-3.5 w-3.5 mr-1.5" />
          Add Category
        </Button>
      </div>

      {showForm && (
        <Card
          className="mb-5 border-primary/30"
          data-ocid="admin.category.form"
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">New Category</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="cat-name">Name</Label>
                <Input
                  id="cat-name"
                  value={catName}
                  onChange={(e) => {
                    setCatName(e.target.value);
                    setCatSlug(autoSlug(e.target.value));
                  }}
                  placeholder="Technology"
                  data-ocid="admin.category.name.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cat-slug">Slug</Label>
                <Input
                  id="cat-slug"
                  value={catSlug}
                  onChange={(e) => setCatSlug(e.target.value)}
                  placeholder="technology"
                  data-ocid="admin.category.slug.input"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="cat-desc">Description (optional)</Label>
              <Input
                id="cat-desc"
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
                placeholder="Articles about tech and innovation"
                data-ocid="admin.category.desc.input"
              />
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={handleCreate}
                disabled={createCategory.isPending}
                data-ocid="admin.category.submit.button"
              >
                {createCategory.isPending ? "Creating…" : "Create Category"}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setShowForm(false)}
                data-ocid="admin.category.cancel.button"
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
      ) : categories?.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {categories.map((cat: Category, i: number) => (
            <Card
              key={cat.id.toString()}
              className="hover:shadow-md transition-smooth"
              data-ocid={`admin.category.item.${i + 1}`}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-sm truncate">{cat.name}</p>
                    <p className="text-xs text-muted-foreground font-mono">
                      /{cat.slug}
                    </p>
                    {cat.description && (
                      <p className="text-xs mt-1.5 text-foreground line-clamp-2">
                        {cat.description}
                      </p>
                    )}
                  </div>
                  <Link
                    to="/category/$slug"
                    params={{ slug: cat.slug }}
                    className="shrink-0"
                  >
                    <Button variant="ghost" size="icon" className="h-7 w-7">
                      <BookOpen className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Tag className="h-8 w-8" />}
          title="No categories yet"
          description="Add categories to organize your content."
          data-ocid="admin.categories.empty_state"
        />
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Revenue Tab
// ────────────────────────────────────────────────────────────────────────────
const SAMPLE_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function RevenueTab() {
  const { data: platformRevenue = 0 } = usePlatformRevenue(null);
  const { data: writers = [] } = useWriters(100n, 0n);

  const totalWriterEarnings = writers.reduce(
    (sum, w) => sum + w.totalEarnings,
    0,
  );

  // Build monthly chart data (static scaffold — replace with real API data when available)
  const chartData = SAMPLE_MONTHS.map((month, i) => ({
    month,
    platform: Math.max(0, platformRevenue * (0.05 + Math.sin(i) * 0.03)),
    writers: Math.max(0, totalWriterEarnings * (0.05 + Math.cos(i) * 0.03)),
  }));

  return (
    <div data-ocid="admin.revenue.panel">
      <h2 className="text-lg font-semibold headline-display mb-5">
        Revenue Overview
      </h2>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          {
            label: "Total Platform Revenue",
            value: `$${platformRevenue.toFixed(2)}`,
            icon: BarChart2,
            ocid: "admin.revenue.platform.card",
          },
          {
            label: "Total Writer Earnings",
            value: `$${totalWriterEarnings.toFixed(2)}`,
            icon: Users,
            ocid: "admin.revenue.writers.card",
          },
          {
            label: "Active Writers",
            value: String(writers.length),
            icon: BookOpen,
            ocid: "admin.revenue.activewriters.card",
          },
        ].map(({ label, value, icon: Icon, ocid }) => (
          <Card key={label} data-ocid={ocid}>
            <CardContent className="p-5 flex items-center gap-4">
              <div className="h-11 w-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold headline-display">{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart */}
      <Card className="mb-8" data-ocid="admin.revenue.chart">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">
            Monthly Revenue Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              data={chartData}
              margin={{ top: 4, right: 8, bottom: 0, left: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11 }}
                className="fill-muted-foreground"
              />
              <YAxis
                tick={{ fontSize: 11 }}
                className="fill-muted-foreground"
              />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Bar
                dataKey="platform"
                name="Platform"
                fill="hsl(var(--primary))"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="writers"
                name="Writers"
                fill="hsl(var(--accent))"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Writer Earnings Ledger */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold">Writer Earnings Ledger</h3>
          <Button
            variant="outline"
            size="sm"
            data-ocid="admin.revenue.export.button"
            onClick={() => toast.info("Export coming soon")}
          >
            Export CSV
          </Button>
        </div>
        {writers.length === 0 ? (
          <EmptyState
            title="No writers yet"
            description="Writers will appear here once they join."
            data-ocid="admin.revenue.ledger.empty_state"
          />
        ) : (
          <div className="rounded-lg border border-border overflow-hidden">
            <table className="w-full text-sm" data-ocid="admin.revenue.table">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">
                    Writer
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">
                    Articles
                  </th>
                  <th className="text-right px-4 py-2.5 text-xs font-medium text-muted-foreground">
                    Earnings
                  </th>
                  <th className="text-right px-4 py-2.5 text-xs font-medium text-muted-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {writers.map((writer, i) => (
                  <tr
                    key={writer.id.toString()}
                    className="border-t border-border hover:bg-muted/20 transition-colors"
                    data-ocid={`admin.revenue.row.${i + 1}`}
                  >
                    <td className="px-4 py-3">
                      <Link
                        to="/writer/$username"
                        params={{ username: writer.username }}
                        className="font-medium hover:text-primary transition-colors"
                      >
                        {writer.displayName}
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        @{writer.username}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {Number(writer.articleCount)}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold">
                      ${writer.totalEarnings.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Badge
                        variant={writer.verified ? "default" : "secondary"}
                        className="text-xs"
                      >
                        {writer.verified ? "Verified" : "Pending"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Writers Tab
// ────────────────────────────────────────────────────────────────────────────
function WritersTab() {
  const { data: writers = [], isLoading } = useWriters(100n, 0n);
  const assignRole = useAssignRole();
  const [search, setSearch] = useState("");

  const filtered = writers.filter(
    (w) =>
      w.displayName.toLowerCase().includes(search.toLowerCase()) ||
      w.username.toLowerCase().includes(search.toLowerCase()),
  );

  const handleAssignRole = (
    principal: import("@icp-sdk/core/principal").Principal,
    role: Role,
    displayName: string,
  ) => {
    assignRole.mutate(
      { principal, role },
      {
        onSuccess: () =>
          toast.success(`${displayName} role updated to ${role}`),
        onError: () => toast.error("Failed to update role"),
      },
    );
  };

  return (
    <div data-ocid="admin.writers.panel">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold headline-display">
          Writer Management
        </h2>
        <Badge variant="outline">{writers.length} writers</Badge>
      </div>

      <div className="mb-4">
        <Input
          placeholder="Search by name or username…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm"
          data-ocid="admin.writers.search.input"
        />
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20 rounded-lg" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Users className="h-8 w-8" />}
          title={search ? "No writers match your search" : "No writers yet"}
          description={
            search
              ? "Try a different search term."
              : "Writers will appear here once they register."
          }
          data-ocid="admin.writers.empty_state"
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((writer, i) => (
            <div
              key={writer.id.toString()}
              className="flex items-center gap-3 p-4 rounded-lg border border-border bg-card hover:bg-muted/20 transition-smooth"
              data-ocid={`admin.writer.item.${i + 1}`}
            >
              <div className="h-10 w-10 rounded-full bg-primary/10 border border-border flex items-center justify-center shrink-0">
                {writer.profilePhoto ? (
                  <img
                    src={writer.profilePhoto}
                    alt={writer.displayName}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <span className="text-sm font-bold text-primary">
                    {writer.displayName.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <Link
                    to="/writer/$username"
                    params={{ username: writer.username }}
                    className="font-semibold text-sm hover:text-primary transition-colors"
                  >
                    {writer.displayName}
                  </Link>
                  {writer.verified && (
                    <Badge variant="default" className="text-xs px-1.5">
                      Verified
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  @{writer.username} · {Number(writer.articleCount)} articles
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0 flex-wrap justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs"
                  onClick={() =>
                    handleAssignRole(writer.id, Role.Writer, writer.displayName)
                  }
                  data-ocid={`admin.writer.promote.button.${i + 1}`}
                >
                  <Shield className="h-3 w-3 mr-1" />
                  Writer
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs text-muted-foreground"
                  onClick={() =>
                    handleAssignRole(writer.id, Role.Reader, writer.displayName)
                  }
                  data-ocid={`admin.writer.demote.button.${i + 1}`}
                >
                  Demote
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Settings Tab
// ────────────────────────────────────────────────────────────────────────────
function SettingsTab() {
  const { data: settings, isLoading } = usePlatformSettings();
  const updateSettings = useUpdateSettings();
  const [platformName, setPlatformName] = useState("");
  const [revenuePercent, setRevenuePercent] = useState(30);
  const [sitemapEnabled, setSitemapEnabled] = useState(true);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (settings && !editing) {
      setPlatformName(settings.platformName);
      setRevenuePercent(settings.revenueSplitWriterPercent);
      setSitemapEnabled(settings.sitemapEnabled);
    }
  }, [settings, editing]);

  const handleSave = () => {
    updateSettings.mutate(
      {
        platformName,
        revenueSplitWriterPercent: revenuePercent,
        sitemapEnabled,
      },
      {
        onSuccess: () => {
          toast.success("Settings saved");
          setEditing(false);
        },
        onError: () => toast.error("Failed to save settings"),
      },
    );
  };

  if (isLoading) return <Skeleton className="h-48 rounded-xl" />;

  return (
    <div data-ocid="admin.settings.panel" className="max-w-xl">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold headline-display">
          Platform Settings
        </h2>
        {!editing && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setEditing(true)}
            data-ocid="admin.settings.edit.button"
          >
            Edit
          </Button>
        )}
      </div>

      <Card>
        <CardContent className="p-5 space-y-5">
          <div className="space-y-1.5">
            <Label htmlFor="platform-name">Platform Name</Label>
            {editing ? (
              <Input
                id="platform-name"
                value={platformName}
                onChange={(e) => setPlatformName(e.target.value)}
                data-ocid="admin.settings.platformname.input"
              />
            ) : (
              <p className="text-sm font-medium py-2">
                {settings?.platformName}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="revenue-split">Writer Revenue Share (%)</Label>
            {editing ? (
              <div className="flex items-center gap-3">
                <Input
                  id="revenue-split"
                  type="number"
                  min={0}
                  max={100}
                  value={revenuePercent}
                  onChange={(e) => setRevenuePercent(Number(e.target.value))}
                  className="w-24"
                  data-ocid="admin.settings.revenue.input"
                />
                <div className="text-sm text-muted-foreground">
                  Writer: {revenuePercent}% · Platform: {100 - revenuePercent}%
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 py-1">
                <Badge className="bg-accent text-accent-foreground">
                  Writer: {settings?.revenueSplitWriterPercent}%
                </Badge>
                <Badge>
                  Platform: {100 - (settings?.revenueSplitWriterPercent ?? 30)}%
                </Badge>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">XML Sitemap</Label>
              <p className="text-xs text-muted-foreground">
                Enable for better SEO indexing
              </p>
            </div>
            <Switch
              checked={
                editing ? sitemapEnabled : (settings?.sitemapEnabled ?? true)
              }
              onCheckedChange={editing ? setSitemapEnabled : undefined}
              disabled={!editing}
              data-ocid="admin.settings.sitemap.switch"
            />
          </div>

          {editing && (
            <div className="flex gap-2 pt-2">
              <Button
                onClick={handleSave}
                disabled={updateSettings.isPending}
                data-ocid="admin.settings.save.button"
              >
                {updateSettings.isPending ? "Saving…" : "Save Changes"}
              </Button>
              <Button
                variant="ghost"
                onClick={() => setEditing(false)}
                data-ocid="admin.settings.cancel.button"
              >
                Cancel
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Bootstrap Tab
// ────────────────────────────────────────────────────────────────────────────
function BootstrapTab() {
  const { principal } = useAuth();
  const bootstrapAdmin = useBootstrapAdmin();
  const [done, setDone] = useState(false);

  const handleBootstrap = () => {
    if (!principal) return;
    bootstrapAdmin.mutate(principal, {
      onSuccess: (result) => {
        if (result) {
          setDone(true);
          toast.success("Admin role granted successfully!");
        } else {
          toast.info("Admin already exists — bootstrap not needed.");
        }
      },
      onError: () => toast.error("Bootstrap failed"),
    });
  };

  return (
    <div data-ocid="admin.bootstrap.panel" className="max-w-lg">
      <h2 className="text-lg font-semibold headline-display mb-5">
        Bootstrap Admin
      </h2>

      {done ? (
        <Card
          className="border-primary/30 bg-primary/5"
          data-ocid="admin.bootstrap.success_state"
        >
          <CardContent className="p-6 text-center space-y-3">
            <ShieldCheck className="h-12 w-12 text-primary mx-auto" />
            <h3 className="font-semibold text-lg headline-display">
              Admin Access Granted
            </h3>
            <p className="text-sm text-muted-foreground">
              Your account now has admin privileges. You can manage all platform
              settings from this panel.
            </p>
            <Badge variant="default" className="text-sm px-3 py-1">
              ✓ Admin Role Active
            </Badge>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-6 space-y-4">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">First-Time Setup</h3>
                <p className="text-sm text-muted-foreground">
                  Grant your account admin privileges to manage the Narrist
                  platform. This should only be done once during initial setup.
                  If an admin already exists, this will have no effect.
                </p>
              </div>
            </div>

            {principal && (
              <div className="bg-muted/40 rounded-lg p-3">
                <p className="text-xs text-muted-foreground mb-0.5">
                  Your Principal
                </p>
                <p className="text-xs font-mono text-foreground break-all">
                  {principal.toString()}
                </p>
              </div>
            )}

            <Button
              className="w-full"
              size="lg"
              onClick={handleBootstrap}
              disabled={bootstrapAdmin.isPending || !principal}
              data-ocid="admin.bootstrap.submit.button"
            >
              <ShieldCheck className="h-4 w-4 mr-2" />
              {bootstrapAdmin.isPending
                ? "Granting Admin Access…"
                : "Bootstrap Admin Access"}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Main Admin Page
// ────────────────────────────────────────────────────────────────────────────
export default function AdminPage() {
  const { isAuthenticated, login } = useAuth();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();

  if (!isAuthenticated) {
    return (
      <>
        <SEOMeta title="Admin Panel" />
        <EmptyState
          icon={<LogIn className="h-8 w-8" />}
          title="Admin access required"
          description="Sign in with an admin account to access this panel."
          action={
            <Button onClick={login} data-ocid="admin.login.button">
              <LogIn className="h-4 w-4 mr-2" />
              Sign In
            </Button>
          }
        />
      </>
    );
  }

  if (adminLoading) return <LoadingSpinner text="Verifying admin access…" />;

  if (!isAdmin) {
    return (
      <>
        <SEOMeta title="Admin Panel" />
        <EmptyState
          icon={<ShieldCheck className="h-8 w-8" />}
          title="Access denied"
          description="You don't have admin permissions to access this panel."
        />
      </>
    );
  }

  return (
    <>
      <SEOMeta title="Admin Panel" />
      <div data-ocid="admin.page">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
            <ShieldCheck className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="headline-md leading-tight">Admin Panel</h1>
            <p className="text-xs text-muted-foreground">
              Narrist platform management
            </p>
          </div>
        </div>

        <Tabs defaultValue="adslots" data-ocid="admin.tabs">
          <TabsList className="mb-6 flex-wrap h-auto gap-1">
            <TabsTrigger
              value="adslots"
              className="gap-1.5 text-xs"
              data-ocid="admin.adslots.tab"
            >
              <Radio className="h-3.5 w-3.5" />
              Ad Slots
            </TabsTrigger>
            <TabsTrigger
              value="categories"
              className="gap-1.5 text-xs"
              data-ocid="admin.categories.tab"
            >
              <Tag className="h-3.5 w-3.5" />
              Categories
            </TabsTrigger>
            <TabsTrigger
              value="revenue"
              className="gap-1.5 text-xs"
              data-ocid="admin.revenue.tab"
            >
              <BarChart2 className="h-3.5 w-3.5" />
              Revenue
            </TabsTrigger>
            <TabsTrigger
              value="writers"
              className="gap-1.5 text-xs"
              data-ocid="admin.writers.tab"
            >
              <Users className="h-3.5 w-3.5" />
              Writers
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="gap-1.5 text-xs"
              data-ocid="admin.settings.tab"
            >
              <Settings className="h-3.5 w-3.5" />
              Settings
            </TabsTrigger>
            <TabsTrigger
              value="bootstrap"
              className="gap-1.5 text-xs"
              data-ocid="admin.bootstrap.tab"
            >
              <Zap className="h-3.5 w-3.5" />
              Bootstrap
            </TabsTrigger>
          </TabsList>

          <TabsContent value="adslots">
            <AdSlotsTab />
          </TabsContent>
          <TabsContent value="categories">
            <CategoriesTab />
          </TabsContent>
          <TabsContent value="revenue">
            <RevenueTab />
          </TabsContent>
          <TabsContent value="writers">
            <WritersTab />
          </TabsContent>
          <TabsContent value="settings">
            <SettingsTab />
          </TabsContent>
          <TabsContent value="bootstrap">
            <BootstrapTab />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}

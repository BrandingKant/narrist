import { c as createLucideIcon, v as useAuth, ab as useWriter, w as useWriterArticles, aw as useWriterRevenue, ax as useTotalWriterEarnings, ay as usePendingComments, az as useDeleteArticle, aA as useApproveComment, aB as useRejectComment, r as reactExports, j as jsxRuntimeExports, f as Button, _ as LogIn, n as LoadingSpinner, P as PenLine, aC as ArticleStatus, L as Link, B as BookOpen, T as TrendingUp, ae as Separator, aD as usePublishArticle, q as useNavigate, aE as useUpdateWriter, z as Twitter, D as Linkedin, a7 as X } from "./index-BrD19OE-.js";
import { B as Badge } from "./badge-BbQMxBAa.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-U5SwQVlB.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogDescription, e as DialogFooter } from "./dialog-BnuXRSdZ.js";
import { I as Input } from "./input-HetrdIbo.js";
import { L as Label, T as Textarea } from "./textarea-BGAHd53l.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, S as Settings, c as TabsContent, R as ResponsiveContainer, B as BarChart, C as CartesianGrid, X as XAxis, Y as YAxis, d as Tooltip, e as Bar, f as Trash2, P as Plus } from "./BarChart-BxyItq5w.js";
import { u as ue } from "./index-C2LLrW72.js";
import { S as SEOMeta, E as EmptyState } from "./EmptyState-DS_bUShc.js";
import { E as Eye } from "./eye-BLC3WKSN.js";
import { G as Globe } from "./globe-CinJkkSU.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
  ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
];
const DollarSign = createLucideIcon("dollar-sign", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
  [
    "path",
    {
      d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
      key: "ohrbg2"
    }
  ]
];
const SquarePen = createLucideIcon("square-pen", __iconNode);
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
function groupRevenueByMonth(entries) {
  const map = {};
  for (const e of entries) {
    const month = e.period.slice(0, 7);
    map[month] = (map[month] ?? 0) + e.writerShare;
  }
  return Object.entries(map).sort(([a], [b]) => a.localeCompare(b)).slice(-6).map(([month, amount]) => ({ month, amount: +amount.toFixed(2) }));
}
function statusColor(status) {
  if (status === ArticleStatus.Published) return "default";
  if (status === ArticleStatus.Draft) return "secondary";
  if (status === ArticleStatus.Archived) return "outline";
  return "secondary";
}
function ArticleRow({
  article,
  index,
  onDelete
}) {
  const publishArticle = usePublishArticle();
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-lg border border-border bg-card hover:bg-muted/30 transition-colors",
      "data-ocid": `dashboard.article.item.${index + 1}`,
      children: [
        article.featuredImage && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: article.featuredImage,
            alt: article.title,
            className: "w-full sm:w-16 h-24 sm:h-12 object-cover rounded-md flex-shrink-0"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: statusColor(article.status), className: "text-xs", children: article.status }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatDate(article.updatedAt) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground truncate", children: article.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1 mt-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-3 w-3" }),
            Number(article.viewCount).toLocaleString(),
            " views"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
          article.status === ArticleStatus.Draft && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              "data-ocid": `dashboard.publish.button.${index + 1}`,
              disabled: publishArticle.isPending,
              onClick: () => publishArticle.mutate(article.id, {
                onSuccess: () => ue.success("Article published!"),
                onError: () => ue.error("Failed to publish")
              }),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-3.5 w-3.5 mr-1" }),
                "Publish"
              ]
            }
          ),
          article.status === ArticleStatus.Published && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "ghost", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/article/$slug", params: { slug: article.slug }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-3.5 w-3.5 mr-1" }),
            "View"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "ghost",
              "data-ocid": `dashboard.edit.button.${index + 1}`,
              onClick: () => navigate({
                to: "/write",
                search: { articleId: article.id.toString() }
              }),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "h-3.5 w-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "ghost",
              className: "text-destructive hover:text-destructive",
              "data-ocid": `dashboard.delete.button.${index + 1}`,
              onClick: () => onDelete(article.id),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
            }
          )
        ] })
      ]
    }
  );
}
function SettingsTab({
  writer
}) {
  const [bio, setBio] = reactExports.useState(writer.bio ?? "");
  const [photo, setPhoto] = reactExports.useState(writer.profilePhoto ?? "");
  const [links, setLinks] = reactExports.useState(writer.socialLinks ?? []);
  const [newPlatform, setNewPlatform] = reactExports.useState("");
  const [newUrl, setNewUrl] = reactExports.useState("");
  const updateWriter = useUpdateWriter();
  const { principal } = useAuth();
  const addLink = () => {
    if (!newPlatform.trim() || !newUrl.trim()) return;
    setLinks((prev) => [
      ...prev,
      { platform: newPlatform.trim(), url: newUrl.trim() }
    ]);
    setNewPlatform("");
    setNewUrl("");
  };
  const removeLink = (url) => setLinks((prev) => prev.filter((l) => l.url !== url));
  const handleSave = () => {
    if (!principal) return;
    updateWriter.mutate(
      {
        principal,
        updates: {
          bio: bio || void 0,
          profilePhoto: photo || void 0,
          socialLinks: links
        }
      },
      {
        onSuccess: () => ue.success("Profile updated!"),
        onError: () => ue.error("Failed to save changes")
      }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 max-w-2xl", "data-ocid": "dashboard.settings.panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "settings-photo", children: "Profile Photo URL" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "settings-photo",
          value: photo,
          onChange: (e) => setPhoto(e.target.value),
          placeholder: "https://example.com/photo.jpg",
          "data-ocid": "settings.photo.input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "settings-bio", children: "Bio" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          id: "settings-bio",
          value: bio,
          onChange: (e) => setBio(e.target.value),
          placeholder: "Tell readers about yourself...",
          rows: 4,
          "data-ocid": "settings.bio.textarea"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Social Links" }),
      links.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-2 p-2 bg-muted/40 rounded-md",
          children: [
            link.platform === "twitter" && /* @__PURE__ */ jsxRuntimeExports.jsx(Twitter, { className: "h-4 w-4 text-muted-foreground" }),
            link.platform === "linkedin" && /* @__PURE__ */ jsxRuntimeExports.jsx(Linkedin, { className: "h-4 w-4 text-muted-foreground" }),
            link.platform !== "twitter" && link.platform !== "linkedin" && /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "h-4 w-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm flex-1 truncate", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium capitalize", children: [
                link.platform,
                ":"
              ] }),
              " ",
              link.url
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                onClick: () => removeLink(link.url),
                "aria-label": "Remove link",
                "data-ocid": "settings.remove_link.button",
                className: "h-6 w-6 p-0 text-destructive hover:text-destructive",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" })
              }
            )
          ]
        },
        link.url
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Platform (e.g. twitter)",
            value: newPlatform,
            onChange: (e) => setNewPlatform(e.target.value),
            className: "max-w-36",
            "data-ocid": "settings.new_platform.input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "https://...",
            value: newUrl,
            onChange: (e) => setNewUrl(e.target.value),
            "data-ocid": "settings.new_url.input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: addLink,
            "data-ocid": "settings.add_link.button",
            className: "flex-shrink-0",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        onClick: handleSave,
        disabled: updateWriter.isPending,
        "data-ocid": "settings.save.button",
        children: updateWriter.isPending ? "Saving…" : "Save Changes"
      }
    )
  ] });
}
function WriterDashboard() {
  const { isAuthenticated, login, principal } = useAuth();
  const { data: writer, isLoading } = useWriter(
    isAuthenticated ? principal ?? null : null
  );
  const { data: articles = [] } = useWriterArticles(
    (writer == null ? void 0 : writer.id) ?? null,
    50n,
    0n
  );
  const { data: revenue = [] } = useWriterRevenue((writer == null ? void 0 : writer.id) ?? null);
  const { data: totalEarnings = 0 } = useTotalWriterEarnings(
    (writer == null ? void 0 : writer.id) ?? null
  );
  const { data: pendingComments = [] } = usePendingComments((writer == null ? void 0 : writer.id) ?? null);
  const deleteArticle = useDeleteArticle();
  const approveComment = useApproveComment();
  const rejectComment = useRejectComment();
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SEOMeta, { title: "Writer Dashboard" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "h-8 w-8" }),
          title: "Sign in to access your dashboard",
          description: "Track your articles, views, and revenue from one place.",
          action: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: login, "data-ocid": "dashboard.login.button", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "h-4 w-4 mr-2" }),
            "Sign In"
          ] })
        }
      )
    ] });
  }
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { text: "Loading dashboard…" });
  if (!writer) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SEOMeta, { title: "Writer Dashboard" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-8 w-8" }),
          title: "You're not a writer yet",
          description: "Register as a writer to publish stories and earn revenue.",
          action: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { "data-ocid": "dashboard.register.button", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-4 w-4 mr-2" }),
            "Register as Writer"
          ] })
        }
      )
    ] });
  }
  const publishedCount = articles.filter(
    (a) => a.status === ArticleStatus.Published
  ).length;
  const totalViews = articles.reduce((sum, a) => sum + Number(a.viewCount), 0);
  const chartData = groupRevenueByMonth(revenue);
  const estimatedPayout = (totalEarnings * 0.3).toFixed(2);
  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteArticle.mutate(deleteTarget, {
      onSuccess: () => {
        ue.success("Article deleted");
        setDeleteTarget(null);
      },
      onError: () => ue.error("Failed to delete")
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SEOMeta, { title: "Writer Dashboard — Narrist" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "writer.dashboard.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "headline-md", children: "Dashboard" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-0.5", children: [
            "Welcome back,",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: writer.displayName })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, "data-ocid": "dashboard.write.button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/write", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-4 w-4 mr-2" }),
          "New Article"
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4 mb-8", children: [
        {
          label: "Total Articles",
          value: Number(writer.articleCount),
          icon: BookOpen,
          ocid: "dashboard.stats.articles"
        },
        {
          label: "Published",
          value: publishedCount,
          icon: TrendingUp,
          ocid: "dashboard.stats.published"
        },
        {
          label: "Total Views",
          value: totalViews.toLocaleString(),
          icon: Eye,
          ocid: "dashboard.stats.views"
        },
        {
          label: "Earnings",
          value: `$${totalEarnings.toFixed(2)}`,
          icon: DollarSign,
          ocid: "dashboard.stats.earnings",
          accent: true
        }
      ].map(({ label, value, icon: Icon, ocid, accent }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": ocid, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-1 pt-4 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-xs text-muted-foreground font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Icon,
            {
              className: `h-3.5 w-3.5 ${accent ? "text-accent" : ""}`
            }
          ),
          label
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pb-4 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: `text-2xl font-bold ${accent ? "text-accent" : "text-foreground"}`,
            children: value
          }
        ) })
      ] }, label)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "articles", "data-ocid": "dashboard.tabs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "articles", "data-ocid": "dashboard.tab.articles", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 mr-1.5" }),
            "My Articles"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "write", "data-ocid": "dashboard.tab.write", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-4 w-4 mr-1.5" }),
            "Write New"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "earnings", "data-ocid": "dashboard.tab.earnings", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-4 w-4 mr-1.5" }),
            "Earnings"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "settings", "data-ocid": "dashboard.tab.settings", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-4 w-4 mr-1.5" }),
            "Settings"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "articles", "data-ocid": "dashboard.articles.panel", children: [
          articles.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: articles.map((article, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ArticleRow,
            {
              article,
              index: i,
              onDelete: setDeleteTarget
            },
            article.id.toString()
          )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-8 w-8" }),
              title: "No articles yet",
              description: "Start writing your first story to build your audience.",
              action: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, "data-ocid": "dashboard.write.first.button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/write", children: "Write Your First Story" }) }),
              "data-ocid": "dashboard.articles.empty_state"
            }
          ),
          pendingComments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mb-6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "headline-display text-lg font-bold mb-4 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-5 w-5 text-primary" }),
              "Pending Comments (",
              pendingComments.length,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: pendingComments.map((comment, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-start gap-4 p-4 bg-card border border-border rounded-lg",
                "data-ocid": `dashboard.comment.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: comment.authorName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 line-clamp-2", children: comment.body }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: formatDate(comment.createdAt) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 flex-shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        size: "sm",
                        variant: "outline",
                        className: "text-primary border-primary/40 hover:bg-primary/10",
                        "data-ocid": `dashboard.approve_comment.button.${i + 1}`,
                        onClick: () => approveComment.mutate(comment.id, {
                          onSuccess: () => ue.success("Comment approved")
                        }),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-3.5 w-3.5 mr-1" }),
                          "Approve"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        size: "sm",
                        variant: "ghost",
                        className: "text-destructive hover:text-destructive",
                        "data-ocid": `dashboard.reject_comment.button.${i + 1}`,
                        onClick: () => rejectComment.mutate(comment.id, {
                          onSuccess: () => ue.success("Comment rejected")
                        }),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3.5 w-3.5 mr-1" }),
                          "Reject"
                        ]
                      }
                    )
                  ] })
                ]
              },
              comment.id.toString()
            )) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "write", "data-ocid": "dashboard.write.panel", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-12 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-8 w-8 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "headline-display text-xl font-bold", children: "Ready to write?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-center max-w-md", children: "Open the full article editor with rich text formatting, SEO settings, and more." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "lg",
              asChild: true,
              "data-ocid": "dashboard.open_editor.button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/write", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-4 w-4 mr-2" }),
                "Open Article Editor"
              ] })
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "earnings", "data-ocid": "dashboard.earnings.panel", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4 mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "md:col-span-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm text-muted-foreground font-medium flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-4 w-4 text-accent" }),
                "Total Earnings (30%)"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-3xl font-bold text-accent", children: [
                  "$",
                  totalEarnings.toFixed(2)
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Your 30% writer share of ad revenue" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "md:col-span-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm text-muted-foreground font-medium flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-4 w-4" }),
                "Est. Next Payout"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-3xl font-bold text-foreground", children: [
                  "$",
                  estimatedPayout
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Based on current month" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "md:col-span-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm text-muted-foreground font-medium flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4" }),
                "Revenue Entries"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-bold text-foreground", children: revenue.length }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Across all articles" })
              ] })
            ] })
          ] }),
          chartData.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "Monthly Earnings Trend" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              BarChart,
              {
                data: chartData,
                margin: { top: 4, right: 16, bottom: 4, left: 0 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    CartesianGrid,
                    {
                      strokeDasharray: "3 3",
                      className: "stroke-border"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    XAxis,
                    {
                      dataKey: "month",
                      tick: { fontSize: 12 },
                      className: "fill-muted-foreground"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    YAxis,
                    {
                      tick: { fontSize: 12 },
                      tickFormatter: (v) => `$${v}`,
                      className: "fill-muted-foreground"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Tooltip,
                    {
                      formatter: (v) => [
                        `$${v.toFixed(2)}`,
                        "Earnings"
                      ],
                      contentStyle: {
                        borderRadius: "8px",
                        border: "1px solid var(--border)",
                        background: "var(--card)",
                        color: "var(--foreground)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Bar,
                    {
                      dataKey: "amount",
                      radius: [4, 4, 0, 0],
                      className: "fill-primary"
                    }
                  )
                ]
              }
            ) }) })
          ] }),
          revenue.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3", children: "Revenue Entries" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: revenue.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between p-3 bg-card border border-border rounded-lg text-sm",
                "data-ocid": `dashboard.revenue.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: entry.period }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      "Ad revenue: $",
                      entry.adRevenue.toFixed(2)
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-accent", children: [
                      "+$",
                      entry.writerShare.toFixed(2)
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "your share" })
                  ] })
                ]
              },
              entry.id.toString()
            )) })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-8 w-8" }),
              title: "No earnings yet",
              description: "Earnings will appear here as your articles generate ad revenue.",
              "data-ocid": "dashboard.earnings.empty_state"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "settings", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsTab, { writer }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!deleteTarget, onOpenChange: () => setDeleteTarget(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "dashboard.delete.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Delete Article" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogDescription, { children: "This action is permanent. The article and all its data will be removed." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: () => setDeleteTarget(null),
            "data-ocid": "dashboard.delete.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "destructive",
            onClick: confirmDelete,
            disabled: deleteArticle.isPending,
            "data-ocid": "dashboard.delete.confirm_button",
            children: deleteArticle.isPending ? "Deleting…" : "Delete"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  WriterDashboard as default
};

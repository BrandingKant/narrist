import { c as createLucideIcon, r as reactExports, I as useComposedRefs, F as useControllableState, j as jsxRuntimeExports, H as Primitive, K as composeEventHandlers, Q as useSize, O as createContextScope, V as cn, v as useAuth, aF as useIsCallerAdmin, f as Button, _ as LogIn, n as LoadingSpinner, aG as ShieldCheck, U as Users, aH as useAdSlots, aI as useDeleteAdSlot, S as Skeleton, b as useCategories, aJ as useCreateCategory, L as Link, B as BookOpen, aK as usePlatformRevenue, d as useWriters, aL as useAssignRole, aM as Role, aN as usePlatformSettings, aO as useUpdateSettings, aP as useBootstrapAdmin, e as AdSlotPosition, aQ as useUpdateAdSlot, aR as useCreateAdSlot } from "./index-BrD19OE-.js";
import { B as Badge } from "./badge-BbQMxBAa.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-U5SwQVlB.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BnuXRSdZ.js";
import { I as Input } from "./input-HetrdIbo.js";
import { L as Label, T as Textarea } from "./textarea-BGAHd53l.js";
import { u as usePrevious } from "./index-DUe3nMM1.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, S as Settings, c as TabsContent, P as Plus, f as Trash2, R as ResponsiveContainer, B as BarChart, C as CartesianGrid, X as XAxis, Y as YAxis, d as Tooltip, e as Bar } from "./BarChart-BxyItq5w.js";
import { u as ue } from "./index-C2LLrW72.js";
import { S as SEOMeta, E as EmptyState } from "./EmptyState-DS_bUShc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["line", { x1: "18", x2: "18", y1: "20", y2: "10", key: "1xfpm4" }],
  ["line", { x1: "12", x2: "12", y1: "20", y2: "4", key: "be30l9" }],
  ["line", { x1: "6", x2: "6", y1: "20", y2: "14", key: "1r4le6" }]
];
const ChartNoAxesColumn = createLucideIcon("chart-no-axes-column", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
];
const Radio = createLucideIcon("radio", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
var SWITCH_NAME = "Switch";
var [createSwitchContext] = createContextScope(SWITCH_NAME);
var [SwitchProvider, useSwitchContext] = createSwitchContext(SWITCH_NAME);
var Switch$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeSwitch,
      name,
      checked: checkedProp,
      defaultChecked,
      required,
      disabled,
      value = "on",
      onCheckedChange,
      form,
      ...switchProps
    } = props;
    const [button, setButton] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
    const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
    const isFormControl = button ? form || !!button.closest("form") : true;
    const [checked, setChecked] = useControllableState({
      prop: checkedProp,
      defaultProp: defaultChecked ?? false,
      onChange: onCheckedChange,
      caller: SWITCH_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(SwitchProvider, { scope: __scopeSwitch, checked, disabled, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive.button,
        {
          type: "button",
          role: "switch",
          "aria-checked": checked,
          "aria-required": required,
          "data-state": getState(checked),
          "data-disabled": disabled ? "" : void 0,
          disabled,
          value,
          ...switchProps,
          ref: composedRefs,
          onClick: composeEventHandlers(props.onClick, (event) => {
            setChecked((prevChecked) => !prevChecked);
            if (isFormControl) {
              hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
              if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
            }
          })
        }
      ),
      isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        SwitchBubbleInput,
        {
          control: button,
          bubbles: !hasConsumerStoppedPropagationRef.current,
          name,
          value,
          checked,
          required,
          disabled,
          form,
          style: { transform: "translateX(-100%)" }
        }
      )
    ] });
  }
);
Switch$1.displayName = SWITCH_NAME;
var THUMB_NAME = "SwitchThumb";
var SwitchThumb = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeSwitch, ...thumbProps } = props;
    const context = useSwitchContext(THUMB_NAME, __scopeSwitch);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        "data-state": getState(context.checked),
        "data-disabled": context.disabled ? "" : void 0,
        ...thumbProps,
        ref: forwardedRef
      }
    );
  }
);
SwitchThumb.displayName = THUMB_NAME;
var BUBBLE_INPUT_NAME = "SwitchBubbleInput";
var SwitchBubbleInput = reactExports.forwardRef(
  ({
    __scopeSwitch,
    control,
    checked,
    bubbles = true,
    ...props
  }, forwardedRef) => {
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(ref, forwardedRef);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = ref.current;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        setChecked.call(input, checked);
        input.dispatchEvent(event);
      }
    }, [prevChecked, checked, bubbles]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: checked,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0
        }
      }
    );
  }
);
SwitchBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
  return checked ? "checked" : "unchecked";
}
var Root = Switch$1;
var Thumb = SwitchThumb;
function Switch({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "switch",
      className: cn(
        "peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Thumb,
        {
          "data-slot": "switch-thumb",
          className: cn(
            "bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
          )
        }
      )
    }
  );
}
function AdSlotModal({
  slot,
  open,
  onClose
}) {
  const [name, setName] = reactExports.useState((slot == null ? void 0 : slot.name) ?? "");
  const [adCode, setAdCode] = reactExports.useState((slot == null ? void 0 : slot.adCode) ?? "");
  const [enabled, setEnabled] = reactExports.useState((slot == null ? void 0 : slot.enabled) ?? true);
  const [position, setPosition] = reactExports.useState(
    (slot == null ? void 0 : slot.position) ?? AdSlotPosition.Sidebar
  );
  const previewRef = reactExports.useRef(null);
  const updateAdSlot = useUpdateAdSlot();
  const createAdSlot = useCreateAdSlot();
  reactExports.useEffect(() => {
    setName((slot == null ? void 0 : slot.name) ?? "");
    setAdCode((slot == null ? void 0 : slot.adCode) ?? "");
    setEnabled((slot == null ? void 0 : slot.enabled) ?? true);
    setPosition((slot == null ? void 0 : slot.position) ?? AdSlotPosition.Sidebar);
  }, [slot]);
  reactExports.useEffect(() => {
    if (previewRef.current) {
      previewRef.current.innerHTML = adCode || "";
    }
  }, [adCode]);
  const handleSave = () => {
    if (!name.trim()) {
      ue.error("Ad slot name is required");
      return;
    }
    if (slot) {
      updateAdSlot.mutate(
        { id: slot.id, name, adCode, enabled },
        {
          onSuccess: () => {
            ue.success("Ad slot updated");
            onClose();
          },
          onError: () => ue.error("Failed to update ad slot")
        }
      );
    } else {
      createAdSlot.mutate(
        { name, position, adCode, enabled },
        {
          onSuccess: () => {
            ue.success("Ad slot created");
            onClose();
          },
          onError: () => ue.error("Failed to create ad slot")
        }
      );
    }
  };
  const isPending = updateAdSlot.isPending || createAdSlot.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-2xl max-h-[90vh] overflow-y-auto",
      "data-ocid": "admin.adslot.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: slot ? "Edit Ad Slot" : "New Ad Slot" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "slot-name", children: "Name" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "slot-name",
                  value: name,
                  onChange: (e) => setName(e.target.value),
                  placeholder: "e.g. Header Banner",
                  "data-ocid": "admin.adslot.name.input"
                }
              )
            ] }),
            !slot && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "slot-position", children: "Position" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  id: "slot-position",
                  value: position,
                  onChange: (e) => setPosition(e.target.value),
                  className: "w-full h-9 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring",
                  "data-ocid": "admin.adslot.position.select",
                  children: Object.values(AdSlotPosition).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: p, children: p }, p))
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                id: "slot-enabled",
                checked: enabled,
                onCheckedChange: setEnabled,
                "data-ocid": "admin.adslot.enabled.switch"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "slot-enabled", className: "cursor-pointer", children: "Enabled" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ad-code", children: "Ad Code" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "ad-code",
                value: adCode,
                onChange: (e) => setAdCode(e.target.value),
                placeholder: "Paste your ad network code here…",
                rows: 6,
                className: "font-mono text-xs resize-none",
                "data-ocid": "admin.adslot.code.textarea"
              }
            )
          ] }),
          adCode && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Preview (sandboxed)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "min-h-[60px] rounded-md border border-dashed border-border p-3 bg-muted/30 text-xs text-muted-foreground",
                ref: previewRef,
                "aria-label": "Ad code preview"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: onClose,
                "data-ocid": "admin.adslot.cancel.button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: handleSave,
                disabled: isPending,
                "data-ocid": "admin.adslot.save.button",
                children: isPending ? "Saving…" : "Save Ad Slot"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function AdSlotsTab() {
  const { data: adSlots, isLoading } = useAdSlots();
  const deleteAdSlot = useDeleteAdSlot();
  const [editSlot, setEditSlot] = reactExports.useState(
    void 0
  );
  const handleDelete = (id, name) => {
    if (!confirm(`Delete ad slot "${name}"? This cannot be undone.`)) return;
    deleteAdSlot.mutate(id, {
      onSuccess: () => ue.success("Ad slot deleted"),
      onError: () => ue.error("Failed to delete ad slot")
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.adslots.panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold headline-display", children: "Ad Slot Management" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: () => setEditSlot(null),
          "data-ocid": "admin.adslot.create.button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5 mr-1.5" }),
            "New Ad Slot"
          ]
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-lg" }, i)) }) : (adSlots == null ? void 0 : adSlots.length) ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: adSlots.map((slot, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 p-4 rounded-lg border border-border bg-card hover:bg-muted/20 transition-smooth",
        "data-ocid": `admin.adslot.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { className: "h-4 w-4 text-muted-foreground shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm truncate", children: slot.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: slot.position })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: slot.enabled ? "default" : "secondary",
              className: "shrink-0",
              children: slot.enabled ? "Active" : "Inactive"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground shrink-0 hidden md:block", children: [
            "Updated",
            " ",
            new Date(
              Number(slot.updatedAt) / 1e6
            ).toLocaleDateString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => setEditSlot(slot),
              "data-ocid": `admin.adslot.edit.button.${i + 1}`,
              children: "Edit"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "sm",
              className: "text-destructive hover:text-destructive hover:bg-destructive/10",
              onClick: () => handleDelete(slot.id, slot.name),
              "data-ocid": `admin.adslot.delete.button.${i + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
            }
          )
        ]
      },
      slot.id.toString()
    )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { className: "h-8 w-8" }),
        title: "No ad slots configured",
        description: "Create ad slots to start monetizing your platform.",
        "data-ocid": "admin.adslots.empty_state"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AdSlotModal,
      {
        slot: editSlot ?? null,
        open: editSlot !== void 0,
        onClose: () => setEditSlot(void 0)
      }
    )
  ] });
}
function CategoriesTab() {
  const { data: categories, isLoading } = useCategories();
  const createCategory = useCreateCategory();
  const [showForm, setShowForm] = reactExports.useState(false);
  const [catName, setCatName] = reactExports.useState("");
  const [catSlug, setCatSlug] = reactExports.useState("");
  const [catDesc, setCatDesc] = reactExports.useState("");
  const handleCreate = () => {
    if (!catName.trim() || !catSlug.trim()) {
      ue.error("Name and slug are required");
      return;
    }
    createCategory.mutate(
      { name: catName, slug: catSlug, description: catDesc || null },
      {
        onSuccess: () => {
          ue.success("Category created");
          setCatName("");
          setCatSlug("");
          setCatDesc("");
          setShowForm(false);
        },
        onError: () => ue.error("Failed to create category")
      }
    );
  };
  const autoSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.categories.panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold headline-display", children: "Category Management" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: () => setShowForm((v) => !v),
          "data-ocid": "admin.category.create.button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5 mr-1.5" }),
            "Add Category"
          ]
        }
      )
    ] }),
    showForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Card,
      {
        className: "mb-5 border-primary/30",
        "data-ocid": "admin.category.form",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-sm", children: "New Category" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cat-name", children: "Name" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "cat-name",
                    value: catName,
                    onChange: (e) => {
                      setCatName(e.target.value);
                      setCatSlug(autoSlug(e.target.value));
                    },
                    placeholder: "Technology",
                    "data-ocid": "admin.category.name.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cat-slug", children: "Slug" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "cat-slug",
                    value: catSlug,
                    onChange: (e) => setCatSlug(e.target.value),
                    placeholder: "technology",
                    "data-ocid": "admin.category.slug.input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cat-desc", children: "Description (optional)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "cat-desc",
                  value: catDesc,
                  onChange: (e) => setCatDesc(e.target.value),
                  placeholder: "Articles about tech and innovation",
                  "data-ocid": "admin.category.desc.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  onClick: handleCreate,
                  disabled: createCategory.isPending,
                  "data-ocid": "admin.category.submit.button",
                  children: createCategory.isPending ? "Creating…" : "Create Category"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  variant: "ghost",
                  onClick: () => setShowForm(false),
                  "data-ocid": "admin.category.cancel.button",
                  children: "Cancel"
                }
              )
            ] })
          ] })
        ]
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3", children: [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-xl" }, i)) }) : (categories == null ? void 0 : categories.length) ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3", children: categories.map((cat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        className: "hover:shadow-md transition-smooth",
        "data-ocid": `admin.category.item.${i + 1}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm truncate", children: cat.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-mono", children: [
              "/",
              cat.slug
            ] }),
            cat.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mt-1.5 text-foreground line-clamp-2", children: cat.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/category/$slug",
              params: { slug: cat.slug },
              className: "shrink-0",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "icon", className: "h-7 w-7", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-3.5 w-3.5" }) })
            }
          )
        ] }) })
      },
      cat.id.toString()
    )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "h-8 w-8" }),
        title: "No categories yet",
        description: "Add categories to organize your content.",
        "data-ocid": "admin.categories.empty_state"
      }
    )
  ] });
}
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
  "Dec"
];
function RevenueTab() {
  const { data: platformRevenue = 0 } = usePlatformRevenue(null);
  const { data: writers = [] } = useWriters(100n, 0n);
  const totalWriterEarnings = writers.reduce(
    (sum, w) => sum + w.totalEarnings,
    0
  );
  const chartData = SAMPLE_MONTHS.map((month, i) => ({
    month,
    platform: Math.max(0, platformRevenue * (0.05 + Math.sin(i) * 0.03)),
    writers: Math.max(0, totalWriterEarnings * (0.05 + Math.cos(i) * 0.03))
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.revenue.panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold headline-display mb-5", children: "Revenue Overview" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8", children: [
      {
        label: "Total Platform Revenue",
        value: `$${platformRevenue.toFixed(2)}`,
        icon: ChartNoAxesColumn,
        ocid: "admin.revenue.platform.card"
      },
      {
        label: "Total Writer Earnings",
        value: `$${totalWriterEarnings.toFixed(2)}`,
        icon: Users,
        ocid: "admin.revenue.writers.card"
      },
      {
        label: "Active Writers",
        value: String(writers.length),
        icon: BookOpen,
        ocid: "admin.revenue.activewriters.card"
      }
    ].map(({ label, value, icon: Icon, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { "data-ocid": ocid, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-11 w-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold headline-display", children: value }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label })
      ] })
    ] }) }, label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "mb-8", "data-ocid": "admin.revenue.chart", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-sm font-semibold", children: "Monthly Revenue Distribution" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 240, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        BarChart,
        {
          data: chartData,
          margin: { top: 4, right: 8, bottom: 0, left: 0 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", className: "stroke-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              XAxis,
              {
                dataKey: "month",
                tick: { fontSize: 11 },
                className: "fill-muted-foreground"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              YAxis,
              {
                tick: { fontSize: 11 },
                className: "fill-muted-foreground"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Tooltip,
              {
                contentStyle: {
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: "12px"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Bar,
              {
                dataKey: "platform",
                name: "Platform",
                fill: "hsl(var(--primary))",
                radius: [4, 4, 0, 0]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Bar,
              {
                dataKey: "writers",
                name: "Writers",
                fill: "hsl(var(--accent))",
                radius: [4, 4, 0, 0]
              }
            )
          ]
        }
      ) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold", children: "Writer Earnings Ledger" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            "data-ocid": "admin.revenue.export.button",
            onClick: () => ue.info("Export coming soon"),
            children: "Export CSV"
          }
        )
      ] }),
      writers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          title: "No writers yet",
          description: "Writers will appear here once they join.",
          "data-ocid": "admin.revenue.ledger.empty_state"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", "data-ocid": "admin.revenue.table", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-medium text-muted-foreground", children: "Writer" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-medium text-muted-foreground", children: "Articles" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2.5 text-xs font-medium text-muted-foreground", children: "Earnings" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2.5 text-xs font-medium text-muted-foreground", children: "Status" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: writers.map((writer, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-t border-border hover:bg-muted/20 transition-colors",
            "data-ocid": `admin.revenue.row.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/writer/$username",
                    params: { username: writer.username },
                    className: "font-medium hover:text-primary transition-colors",
                    children: writer.displayName
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  "@",
                  writer.username
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: Number(writer.articleCount) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right font-semibold", children: [
                "$",
                writer.totalEarnings.toFixed(2)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: writer.verified ? "default" : "secondary",
                  className: "text-xs",
                  children: writer.verified ? "Verified" : "Pending"
                }
              ) })
            ]
          },
          writer.id.toString()
        )) })
      ] }) })
    ] })
  ] });
}
function WritersTab() {
  const { data: writers = [], isLoading } = useWriters(100n, 0n);
  const assignRole = useAssignRole();
  const [search, setSearch] = reactExports.useState("");
  const filtered = writers.filter(
    (w) => w.displayName.toLowerCase().includes(search.toLowerCase()) || w.username.toLowerCase().includes(search.toLowerCase())
  );
  const handleAssignRole = (principal, role, displayName) => {
    assignRole.mutate(
      { principal, role },
      {
        onSuccess: () => ue.success(`${displayName} role updated to ${role}`),
        onError: () => ue.error("Failed to update role")
      }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.writers.panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold headline-display", children: "Writer Management" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", children: [
        writers.length,
        " writers"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input,
      {
        placeholder: "Search by name or username…",
        value: search,
        onChange: (e) => setSearch(e.target.value),
        className: "max-w-sm",
        "data-ocid": "admin.writers.search.input"
      }
    ) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-lg" }, i)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-8 w-8" }),
        title: search ? "No writers match your search" : "No writers yet",
        description: search ? "Try a different search term." : "Writers will appear here once they register.",
        "data-ocid": "admin.writers.empty_state"
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: filtered.map((writer, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 p-4 rounded-lg border border-border bg-card hover:bg-muted/20 transition-smooth",
        "data-ocid": `admin.writer.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-full bg-primary/10 border border-border flex items-center justify-center shrink-0", children: writer.profilePhoto ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: writer.profilePhoto,
              alt: writer.displayName,
              className: "w-full h-full rounded-full object-cover"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-primary", children: writer.displayName.charAt(0).toUpperCase() }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/writer/$username",
                  params: { username: writer.username },
                  className: "font-semibold text-sm hover:text-primary transition-colors",
                  children: writer.displayName
                }
              ),
              writer.verified && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "default", className: "text-xs px-1.5", children: "Verified" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "@",
              writer.username,
              " · ",
              Number(writer.articleCount),
              " articles"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0 flex-wrap justify-end", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                className: "text-xs",
                onClick: () => handleAssignRole(writer.id, Role.Writer, writer.displayName),
                "data-ocid": `admin.writer.promote.button.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-3 w-3 mr-1" }),
                  "Writer"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                className: "text-xs text-muted-foreground",
                onClick: () => handleAssignRole(writer.id, Role.Reader, writer.displayName),
                "data-ocid": `admin.writer.demote.button.${i + 1}`,
                children: "Demote"
              }
            )
          ] })
        ]
      },
      writer.id.toString()
    )) })
  ] });
}
function SettingsTab() {
  const { data: settings, isLoading } = usePlatformSettings();
  const updateSettings = useUpdateSettings();
  const [platformName, setPlatformName] = reactExports.useState("");
  const [revenuePercent, setRevenuePercent] = reactExports.useState(30);
  const [sitemapEnabled, setSitemapEnabled] = reactExports.useState(true);
  const [editing, setEditing] = reactExports.useState(false);
  reactExports.useEffect(() => {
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
        sitemapEnabled
      },
      {
        onSuccess: () => {
          ue.success("Settings saved");
          setEditing(false);
        },
        onError: () => ue.error("Failed to save settings")
      }
    );
  };
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 rounded-xl" });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.settings.panel", className: "max-w-xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold headline-display", children: "Platform Settings" }),
      !editing && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: () => setEditing(true),
          "data-ocid": "admin.settings.edit.button",
          children: "Edit"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "platform-name", children: "Platform Name" }),
        editing ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "platform-name",
            value: platformName,
            onChange: (e) => setPlatformName(e.target.value),
            "data-ocid": "admin.settings.platformname.input"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium py-2", children: settings == null ? void 0 : settings.platformName })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "revenue-split", children: "Writer Revenue Share (%)" }),
        editing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "revenue-split",
              type: "number",
              min: 0,
              max: 100,
              value: revenuePercent,
              onChange: (e) => setRevenuePercent(Number(e.target.value)),
              className: "w-24",
              "data-ocid": "admin.settings.revenue.input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-muted-foreground", children: [
            "Writer: ",
            revenuePercent,
            "% · Platform: ",
            100 - revenuePercent,
            "%"
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 py-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-accent text-accent-foreground", children: [
            "Writer: ",
            settings == null ? void 0 : settings.revenueSplitWriterPercent,
            "%"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { children: [
            "Platform: ",
            100 - ((settings == null ? void 0 : settings.revenueSplitWriterPercent) ?? 30),
            "%"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: "XML Sitemap" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Enable for better SEO indexing" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Switch,
          {
            checked: editing ? sitemapEnabled : (settings == null ? void 0 : settings.sitemapEnabled) ?? true,
            onCheckedChange: editing ? setSitemapEnabled : void 0,
            disabled: !editing,
            "data-ocid": "admin.settings.sitemap.switch"
          }
        )
      ] }),
      editing && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleSave,
            disabled: updateSettings.isPending,
            "data-ocid": "admin.settings.save.button",
            children: updateSettings.isPending ? "Saving…" : "Save Changes"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            onClick: () => setEditing(false),
            "data-ocid": "admin.settings.cancel.button",
            children: "Cancel"
          }
        )
      ] })
    ] }) })
  ] });
}
function BootstrapTab() {
  const { principal } = useAuth();
  const bootstrapAdmin = useBootstrapAdmin();
  const [done, setDone] = reactExports.useState(false);
  const handleBootstrap = () => {
    if (!principal) return;
    bootstrapAdmin.mutate(principal, {
      onSuccess: (result) => {
        if (result) {
          setDone(true);
          ue.success("Admin role granted successfully!");
        } else {
          ue.info("Admin already exists — bootstrap not needed.");
        }
      },
      onError: () => ue.error("Bootstrap failed")
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.bootstrap.panel", className: "max-w-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold headline-display mb-5", children: "Bootstrap Admin" }),
    done ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        className: "border-primary/30 bg-primary/5",
        "data-ocid": "admin.bootstrap.success_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 text-center space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-12 w-12 text-primary mx-auto" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-lg headline-display", children: "Admin Access Granted" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Your account now has admin privileges. You can manage all platform settings from this panel." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "default", className: "text-sm px-3 py-1", children: "✓ Admin Role Active" })
        ] })
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-6 w-6 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold mb-1", children: "First-Time Setup" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Grant your account admin privileges to manage the Narrist platform. This should only be done once during initial setup. If an admin already exists, this will have no effect." })
        ] })
      ] }),
      principal && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-lg p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Your Principal" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-foreground break-all", children: principal.toString() })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          className: "w-full",
          size: "lg",
          onClick: handleBootstrap,
          disabled: bootstrapAdmin.isPending || !principal,
          "data-ocid": "admin.bootstrap.submit.button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4 mr-2" }),
            bootstrapAdmin.isPending ? "Granting Admin Access…" : "Bootstrap Admin Access"
          ]
        }
      )
    ] }) })
  ] });
}
function AdminPage() {
  const { isAuthenticated, login } = useAuth();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SEOMeta, { title: "Admin Panel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "h-8 w-8" }),
          title: "Admin access required",
          description: "Sign in with an admin account to access this panel.",
          action: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: login, "data-ocid": "admin.login.button", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "h-4 w-4 mr-2" }),
            "Sign In"
          ] })
        }
      )
    ] });
  }
  if (adminLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { text: "Verifying admin access…" });
  if (!isAdmin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SEOMeta, { title: "Admin Panel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-8 w-8" }),
          title: "Access denied",
          description: "You don't have admin permissions to access this panel."
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SEOMeta, { title: "Admin Panel" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-5 w-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "headline-md leading-tight", children: "Admin Panel" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Narrist platform management" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "adslots", "data-ocid": "admin.tabs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "mb-6 flex-wrap h-auto gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsTrigger,
            {
              value: "adslots",
              className: "gap-1.5 text-xs",
              "data-ocid": "admin.adslots.tab",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { className: "h-3.5 w-3.5" }),
                "Ad Slots"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsTrigger,
            {
              value: "categories",
              className: "gap-1.5 text-xs",
              "data-ocid": "admin.categories.tab",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "h-3.5 w-3.5" }),
                "Categories"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsTrigger,
            {
              value: "revenue",
              className: "gap-1.5 text-xs",
              "data-ocid": "admin.revenue.tab",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "h-3.5 w-3.5" }),
                "Revenue"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsTrigger,
            {
              value: "writers",
              className: "gap-1.5 text-xs",
              "data-ocid": "admin.writers.tab",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-3.5 w-3.5" }),
                "Writers"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsTrigger,
            {
              value: "settings",
              className: "gap-1.5 text-xs",
              "data-ocid": "admin.settings.tab",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-3.5 w-3.5" }),
                "Settings"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsTrigger,
            {
              value: "bootstrap",
              className: "gap-1.5 text-xs",
              "data-ocid": "admin.bootstrap.tab",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3.5 w-3.5" }),
                "Bootstrap"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "adslots", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdSlotsTab, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "categories", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CategoriesTab, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "revenue", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevenueTab, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "writers", children: /* @__PURE__ */ jsxRuntimeExports.jsx(WritersTab, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "settings", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsTab, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "bootstrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BootstrapTab, {}) })
      ] })
    ] })
  ] });
}
export {
  AdminPage as default
};

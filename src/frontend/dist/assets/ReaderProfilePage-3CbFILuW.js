import { c as createLucideIcon, r as reactExports, E as useDirection, F as useControllableState, j as jsxRuntimeExports, G as Root, H as Primitive, I as useComposedRefs, J as Item, K as composeEventHandlers, M as createRovingFocusGroupScope, N as Presence, O as createContextScope, Q as useSize, V as cn, v as useAuth, x as useReader, W as useFollowedWriters, X as useRemoveSavedArticle, Y as useUnfollowWriter, Z as ThemePreference, n as LoadingSpinner, f as Button, _ as LogIn, $ as User, B as BookOpen, a0 as Sun, a1 as Moon, a2 as Monitor, S as Skeleton, L as Link, a3 as useActor, a4 as useQueryClient, a5 as useMutation, a6 as useArticle, a7 as X, a8 as createActor } from "./index-BrD19OE-.js";
import { B as Badge } from "./badge-BbQMxBAa.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-U5SwQVlB.js";
import { T as Textarea, L as Label } from "./textarea-BGAHd53l.js";
import { u as usePrevious } from "./index-DUe3nMM1.js";
import { u as ue } from "./index-C2LLrW72.js";
import { A as ArticleCard } from "./ArticleCard-CBrtYjrs.js";
import { S as SEOMeta, E as EmptyState } from "./EmptyState-DS_bUShc.js";
import { S as Save } from "./save-K2YfiZ6M.js";
import "./eye-BLC3WKSN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", key: "1fy3hk" }]
];
const Bookmark = createLucideIcon("bookmark", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]];
const Circle = createLucideIcon("circle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m16 11 2 2 4-4", key: "9rsbq5" }],
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const UserCheck = createLucideIcon("user-check", __iconNode);
var RADIO_NAME = "Radio";
var [createRadioContext, createRadioScope] = createContextScope(RADIO_NAME);
var [RadioProvider, useRadioContext] = createRadioContext(RADIO_NAME);
var Radio = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeRadio,
      name,
      checked = false,
      required,
      disabled,
      value = "on",
      onCheck,
      form,
      ...radioProps
    } = props;
    const [button, setButton] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
    const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
    const isFormControl = button ? form || !!button.closest("form") : true;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(RadioProvider, { scope: __scopeRadio, checked, disabled, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive.button,
        {
          type: "button",
          role: "radio",
          "aria-checked": checked,
          "data-state": getState(checked),
          "data-disabled": disabled ? "" : void 0,
          disabled,
          value,
          ...radioProps,
          ref: composedRefs,
          onClick: composeEventHandlers(props.onClick, (event) => {
            if (!checked) onCheck == null ? void 0 : onCheck();
            if (isFormControl) {
              hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
              if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
            }
          })
        }
      ),
      isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        RadioBubbleInput,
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
Radio.displayName = RADIO_NAME;
var INDICATOR_NAME = "RadioIndicator";
var RadioIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeRadio, forceMount, ...indicatorProps } = props;
    const context = useRadioContext(INDICATOR_NAME, __scopeRadio);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Presence, { present: forceMount || context.checked, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        "data-state": getState(context.checked),
        "data-disabled": context.disabled ? "" : void 0,
        ...indicatorProps,
        ref: forwardedRef
      }
    ) });
  }
);
RadioIndicator.displayName = INDICATOR_NAME;
var BUBBLE_INPUT_NAME = "RadioBubbleInput";
var RadioBubbleInput = reactExports.forwardRef(
  ({
    __scopeRadio,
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
      Primitive.input,
      {
        type: "radio",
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
RadioBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
  return checked ? "checked" : "unchecked";
}
var ARROW_KEYS = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
var RADIO_GROUP_NAME = "RadioGroup";
var [createRadioGroupContext] = createContextScope(RADIO_GROUP_NAME, [
  createRovingFocusGroupScope,
  createRadioScope
]);
var useRovingFocusGroupScope = createRovingFocusGroupScope();
var useRadioScope = createRadioScope();
var [RadioGroupProvider, useRadioGroupContext] = createRadioGroupContext(RADIO_GROUP_NAME);
var RadioGroup$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeRadioGroup,
      name,
      defaultValue,
      value: valueProp,
      required = false,
      disabled = false,
      orientation,
      dir,
      loop = true,
      onValueChange,
      ...groupProps
    } = props;
    const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeRadioGroup);
    const direction = useDirection(dir);
    const [value, setValue] = useControllableState({
      prop: valueProp,
      defaultProp: defaultValue ?? null,
      onChange: onValueChange,
      caller: RADIO_GROUP_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      RadioGroupProvider,
      {
        scope: __scopeRadioGroup,
        name,
        required,
        disabled,
        value,
        onValueChange: setValue,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Root,
          {
            asChild: true,
            ...rovingFocusGroupScope,
            orientation,
            dir: direction,
            loop,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Primitive.div,
              {
                role: "radiogroup",
                "aria-required": required,
                "aria-orientation": orientation,
                "data-disabled": disabled ? "" : void 0,
                dir: direction,
                ...groupProps,
                ref: forwardedRef
              }
            )
          }
        )
      }
    );
  }
);
RadioGroup$1.displayName = RADIO_GROUP_NAME;
var ITEM_NAME = "RadioGroupItem";
var RadioGroupItem$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeRadioGroup, disabled, ...itemProps } = props;
    const context = useRadioGroupContext(ITEM_NAME, __scopeRadioGroup);
    const isDisabled = context.disabled || disabled;
    const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeRadioGroup);
    const radioScope = useRadioScope(__scopeRadioGroup);
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(forwardedRef, ref);
    const checked = context.value === itemProps.value;
    const isArrowKeyPressedRef = reactExports.useRef(false);
    reactExports.useEffect(() => {
      const handleKeyDown = (event) => {
        if (ARROW_KEYS.includes(event.key)) {
          isArrowKeyPressedRef.current = true;
        }
      };
      const handleKeyUp = () => isArrowKeyPressedRef.current = false;
      document.addEventListener("keydown", handleKeyDown);
      document.addEventListener("keyup", handleKeyUp);
      return () => {
        document.removeEventListener("keydown", handleKeyDown);
        document.removeEventListener("keyup", handleKeyUp);
      };
    }, []);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Item,
      {
        asChild: true,
        ...rovingFocusGroupScope,
        focusable: !isDisabled,
        active: checked,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Radio,
          {
            disabled: isDisabled,
            required: context.required,
            checked,
            ...radioScope,
            ...itemProps,
            name: context.name,
            ref: composedRefs,
            onCheck: () => context.onValueChange(itemProps.value),
            onKeyDown: composeEventHandlers((event) => {
              if (event.key === "Enter") event.preventDefault();
            }),
            onFocus: composeEventHandlers(itemProps.onFocus, () => {
              var _a;
              if (isArrowKeyPressedRef.current) (_a = ref.current) == null ? void 0 : _a.click();
            })
          }
        )
      }
    );
  }
);
RadioGroupItem$1.displayName = ITEM_NAME;
var INDICATOR_NAME2 = "RadioGroupIndicator";
var RadioGroupIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeRadioGroup, ...indicatorProps } = props;
    const radioScope = useRadioScope(__scopeRadioGroup);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(RadioIndicator, { ...radioScope, ...indicatorProps, ref: forwardedRef });
  }
);
RadioGroupIndicator.displayName = INDICATOR_NAME2;
var Root2 = RadioGroup$1;
var Item2 = RadioGroupItem$1;
var Indicator = RadioGroupIndicator;
function RadioGroup({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root2,
    {
      "data-slot": "radio-group",
      className: cn("grid gap-3", className),
      ...props
    }
  );
}
function RadioGroupItem({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Item2,
    {
      "data-slot": "radio-group-item",
      className: cn(
        "border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Indicator,
        {
          "data-slot": "radio-group-indicator",
          className: "relative flex items-center justify-center",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "fill-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2" })
        }
      )
    }
  );
}
function useUpdateReader() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      principal,
      bio,
      themePreference
    }) => actor.updateReader(principal, bio, themePreference),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reader"] })
  });
}
function SavedArticleRow({
  articleId,
  index,
  onUnsave
}) {
  const { data: article, isLoading } = useArticle(articleId);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-lg" });
  if (!article) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-start justify-between gap-3 p-3 rounded-lg border border-border bg-card hover:bg-muted/30 transition-smooth",
      "data-ocid": `reader.saved.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/article/$slug",
            params: { slug: article.slug },
            className: "flex-1 min-w-0 group",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold line-clamp-1 group-hover:text-primary transition-colors", children: article.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5 line-clamp-1", children: [
                article.category,
                " · ",
                Number(article.readTimeMinutes),
                " min read"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "icon",
            className: "h-7 w-7 shrink-0 text-muted-foreground hover:text-destructive",
            onClick: () => onUnsave(articleId),
            "aria-label": "Unsave article",
            "data-ocid": `reader.unsave.button.${index + 1}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
          }
        )
      ]
    }
  );
}
function ReaderProfilePage() {
  const { isAuthenticated, isInitializing, login, principal } = useAuth();
  const { data: reader, isLoading } = useReader(
    isAuthenticated ? principal ?? null : null
  );
  const { data: followedWriters, isLoading: writersLoading } = useFollowedWriters(isAuthenticated ? principal ?? null : null);
  const updateReader = useUpdateReader();
  const removeSaved = useRemoveSavedArticle();
  const unfollowWriter = useUnfollowWriter();
  const [editingBio, setEditingBio] = reactExports.useState(false);
  const [bioValue, setBioValue] = reactExports.useState("");
  const [selectedTheme, setSelectedTheme] = reactExports.useState(
    ThemePreference.System
  );
  if (reader && !editingBio && selectedTheme === ThemePreference.System && reader.themePreference !== ThemePreference.System) {
    setSelectedTheme(reader.themePreference);
  }
  if (isInitializing || isLoading)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { text: "Loading profile…" });
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SEOMeta, { title: "My Profile" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "h-8 w-8" }),
          title: "Sign in to view your profile",
          description: "Create a reader account to save articles, follow writers, and track your reading history.",
          action: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: login, "data-ocid": "reader.profile.login.button", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "h-4 w-4 mr-2" }),
            "Sign In"
          ] })
        }
      )
    ] });
  }
  const handleSaveBio = () => {
    if (!principal) return;
    updateReader.mutate(
      { principal, bio: bioValue || null, themePreference: null },
      {
        onSuccess: () => {
          setEditingBio(false);
          ue.success("Bio updated");
        },
        onError: () => ue.error("Failed to update bio")
      }
    );
  };
  const handleThemeChange = (val) => {
    const theme = val;
    setSelectedTheme(theme);
    if (!principal) return;
    updateReader.mutate(
      { principal, bio: null, themePreference: theme },
      {
        onSuccess: () => ue.success("Theme preference saved"),
        onError: () => ue.error("Failed to save theme preference")
      }
    );
  };
  const handleUnsave = (articleId) => {
    if (!principal) return;
    removeSaved.mutate(
      { principal, articleId },
      { onSuccess: () => ue.success("Article removed from saved") }
    );
  };
  const handleUnfollow = (writerId) => {
    if (!principal) return;
    unfollowWriter.mutate(
      { principal, writerId },
      { onSuccess: () => ue.success("Unfollowed writer") }
    );
  };
  const savedArticles = (reader == null ? void 0 : reader.savedArticles) ?? [];
  const readHistory = (reader == null ? void 0 : reader.readHistory.slice(0, 10)) ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SEOMeta, { title: "My Profile" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-3xl mx-auto space-y-8",
        "data-ocid": "reader.profile.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-7 w-7 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "headline-md mb-1", children: "My Profile" }),
              principal && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-metadata text-xs font-mono truncate max-w-xs", children: [
                principal.toString().slice(0, 32),
                "…"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-2 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-3 w-3 mr-1" }),
                  readHistory.length,
                  " articles read"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: "h-3 w-3 mr-1" }),
                  savedArticles.length,
                  " saved"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "h-3 w-3 mr-1" }),
                  (followedWriters == null ? void 0 : followedWriters.length) ?? 0,
                  " followed"
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "reader.bio.card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "About Me" }),
              !editingBio && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  onClick: () => {
                    setBioValue((reader == null ? void 0 : reader.bio) ?? "");
                    setEditingBio(true);
                  },
                  "data-ocid": "reader.bio.edit.button",
                  children: "Edit"
                }
              )
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: editingBio ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  value: bioValue,
                  onChange: (e) => setBioValue(e.target.value),
                  placeholder: "Tell the world about yourself…",
                  rows: 4,
                  maxLength: 500,
                  className: "resize-none",
                  "data-ocid": "reader.bio.textarea"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    onClick: handleSaveBio,
                    disabled: updateReader.isPending,
                    "data-ocid": "reader.bio.save.button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-3.5 w-3.5 mr-1.5" }),
                      "Save"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    variant: "ghost",
                    onClick: () => setEditingBio(false),
                    "data-ocid": "reader.bio.cancel.button",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground ml-auto", children: [
                  bioValue.length,
                  "/500"
                ] })
              ] })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: (reader == null ? void 0 : reader.bio) ?? "No bio set yet. Click Edit to add one." }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "reader.theme.card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "Theme Preference" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              RadioGroup,
              {
                value: selectedTheme,
                onValueChange: handleThemeChange,
                className: "flex flex-wrap gap-3",
                "data-ocid": "reader.theme.select",
                children: [
                  {
                    val: ThemePreference.Light,
                    label: "Light",
                    icon: Sun
                  },
                  { val: ThemePreference.Dark, label: "Dark", icon: Moon },
                  {
                    val: ThemePreference.System,
                    label: "System",
                    icon: Monitor
                  }
                ].map(({ val, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    RadioGroupItem,
                    {
                      value: val,
                      id: `theme-${val}`,
                      className: "sr-only"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: `theme-${val}`,
                      className: `flex items-center gap-2 px-4 py-2.5 rounded-lg border cursor-pointer transition-smooth text-sm font-medium ${selectedTheme === val ? "border-primary bg-primary/10 text-primary" : "border-border bg-card hover:bg-muted/40 text-foreground"}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }),
                        label
                      ]
                    }
                  )
                ] }, val))
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "reader.saved.section", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: "h-5 w-5 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold headline-display", children: "Saved Articles" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "ml-auto", children: savedArticles.length })
            ] }),
            savedArticles.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              EmptyState,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: "h-7 w-7" }),
                title: "No saved articles yet",
                description: "Browse articles and click the bookmark icon to save them here.",
                "data-ocid": "reader.saved.empty_state"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: savedArticles.map((id, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              SavedArticleRow,
              {
                articleId: id,
                index: i,
                onUnsave: handleUnsave
              },
              id.toString()
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "reader.history.section", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-5 w-5 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold headline-display", children: "Recently Read" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "ml-auto", children: readHistory.length })
            ] }),
            readHistory.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              EmptyState,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-7 w-7" }),
                title: "No reading history yet",
                description: "Articles you read will appear here.",
                "data-ocid": "reader.history.empty_state"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: readHistory.map((id, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              RecentArticleCard,
              {
                articleId: id,
                index: i
              },
              id.toString()
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "reader.followed.section", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "h-5 w-5 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold headline-display", children: "Followed Writers" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "ml-auto", children: (followedWriters == null ? void 0 : followedWriters.length) ?? 0 })
            ] }),
            writersLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-xl" }, i)) }) : (followedWriters == null ? void 0 : followedWriters.length) === 0 || !followedWriters ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              EmptyState,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "h-7 w-7" }),
                title: "Not following anyone yet",
                description: "Follow writers to see their latest content in your feed.",
                "data-ocid": "reader.followed.empty_state"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: followedWriters.map((writer, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Card,
              {
                className: "group hover:shadow-md transition-smooth",
                "data-ocid": `reader.followed.item.${i + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-3", children: [
                  writer.profilePhoto ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: writer.profilePhoto,
                      alt: writer.displayName,
                      className: "h-10 w-10 rounded-full object-cover border border-border shrink-0"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-full bg-primary/10 border border-border flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Link,
                      {
                        to: "/writer/$username",
                        params: { username: writer.username },
                        className: "text-sm font-semibold hover:text-primary transition-colors block truncate",
                        children: writer.displayName
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      "@",
                      writer.username,
                      " · ",
                      Number(writer.articleCount),
                      " ",
                      "articles"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      className: "text-xs text-muted-foreground hover:text-destructive shrink-0",
                      onClick: () => handleUnfollow(writer.id),
                      "data-ocid": `reader.unfollow.button.${i + 1}`,
                      children: "Unfollow"
                    }
                  )
                ] })
              },
              writer.id.toString()
            )) })
          ] })
        ]
      }
    )
  ] });
}
function RecentArticleCard({
  articleId,
  index
}) {
  const { data: article, isLoading } = useArticle(articleId);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 rounded-xl" });
  if (!article) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ArticleCard, { article, variant: "compact", index });
}
export {
  ReaderProfilePage as default
};

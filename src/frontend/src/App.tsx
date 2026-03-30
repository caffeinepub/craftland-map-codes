import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  Check,
  Copy,
  Grid3x3,
  ImageIcon,
  Loader2,
  Lock,
  MapIcon,
  MapPin,
  Plus,
  Search,
  Trash2,
  UploadCloud,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SiDiscord, SiX, SiYoutube } from "react-icons/si";
import { toast } from "sonner";
import type { MapCode } from "./backend.d";
import {
  useCreateMapCode,
  useDeleteMapCode,
  useGetMapCodes,
} from "./hooks/useQueries";

const ADMIN_PIN = "7749";
const SESSION_KEY = "craftland_admin";

const SAMPLE_CODES: MapCode[] = [
  {
    id: BigInt(1),
    title: "Zombie Survival Arena",
    mapCode: "0123-4567-8901",
    description:
      "Survive endless waves of zombies in this intense arena. Collect weapons and power-ups to stay alive!",
    owner: "" as any,
    createdAt: BigInt(Date.now()),
  },
  {
    id: BigInt(2),
    title: "Parkour Paradise",
    mapCode: "9876-5432-1098",
    description:
      "Test your skills in the ultimate parkour challenge. Over 50 levels of platforming madness!",
    owner: "" as any,
    createdAt: BigInt(Date.now()),
  },
  {
    id: BigInt(3),
    title: "1v1 Build Battle Zone",
    mapCode: "1111-2222-3333",
    description:
      "The most competitive build battle arena. Practice your editing and building skills here.",
    owner: "" as any,
    createdAt: BigInt(Date.now()),
  },
  {
    id: BigInt(4),
    title: "Box Fight Championship",
    mapCode: "4444-5555-6666",
    description:
      "Classic box fight arena with ranked matchmaking. Sharpen your close-range combat skills.",
    owner: "" as any,
    createdAt: BigInt(Date.now()),
  },
  {
    id: BigInt(5),
    title: "Deathrun Extreme 3.0",
    mapCode: "7777-8888-9999",
    description:
      "The most brutal deathrun ever created. Over 100 traps and obstacles stand between you and victory.",
    owner: "" as any,
    createdAt: BigInt(Date.now()),
  },
  {
    id: BigInt(6),
    title: "Hide & Seek City",
    mapCode: "2468-1357-9246",
    description:
      "A massive city map with countless hiding spots. Perfect for hide and seek with up to 16 players.",
    owner: "" as any,
    createdAt: BigInt(Date.now()),
  },
];

const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d", "sk-e", "sk-f"];

function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success("Map code copied!", { description: code });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      data-ocid="mapcode.copy_button"
      className="btn-neon flex items-center gap-2 px-4 py-2 rounded-md text-xs font-bold tracking-widest uppercase transition-all duration-200 hover:scale-105"
    >
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.span
            key="check"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="flex items-center gap-2"
          >
            <Check className="w-3.5 h-3.5" /> COPIED!
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="flex items-center gap-2"
          >
            <Copy className="w-3.5 h-3.5" /> COPY CODE
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

function MapCard({
  entry,
  index,
  onDelete,
  isDeletable,
}: {
  entry: MapCode;
  index: number;
  onDelete?: (id: bigint) => void;
  isDeletable?: boolean;
}) {
  const imageUrl = entry.image ? entry.image.getDirectURL() : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
      data-ocid={`mapcode.item.${index + 1}`}
      className="card-surface card-surface-hover rounded-lg flex flex-col relative overflow-hidden transition-all duration-200 group"
    >
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-60 z-10" />

      {imageUrl && (
        <div className="w-full aspect-[1280/574] overflow-hidden relative">
          <img
            src={imageUrl}
            alt={entry.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      )}

      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="p-1.5 rounded bg-neon-cyan/10 text-neon-cyan flex-shrink-0">
              <MapPin className="w-3.5 h-3.5" />
            </div>
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-foreground truncate">
              {entry.title}
            </h3>
          </div>
          {isDeletable && onDelete && (
            <button
              type="button"
              onClick={() => onDelete(entry.id)}
              data-ocid={`mapcode.delete_button.${index + 1}`}
              className="flex-shrink-0 p-1.5 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {entry.description && (
          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
            {entry.description}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-2 border-t border-border/50">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-muted-foreground/60 text-[10px] uppercase tracking-widest">
              Code
            </span>
            <code className="text-neon-cyan font-mono text-sm font-bold tracking-wider bg-neon-cyan/10 px-2 py-0.5 rounded neon-text-glow truncate">
              {entry.mapCode}
            </code>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <CopyButton code={entry.mapCode} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SubmitForm() {
  const [title, setTitle] = useState("");
  const [mapCode, setMapCode] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const createMutation = useCreateMapCode();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;
    setImageFile(file);
    const url = URL.createObjectURL(file);
    setImagePreview(url);
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !mapCode.trim()) {
      toast.error("Title and map code are required!");
      return;
    }
    try {
      let imageBytes: Uint8Array<ArrayBuffer> | undefined;
      if (imageFile) {
        const buffer = await imageFile.arrayBuffer();
        imageBytes = new Uint8Array(buffer) as Uint8Array<ArrayBuffer>;
        setUploadProgress(0);
      }
      await createMutation.mutateAsync({
        title: title.trim(),
        mapCode: mapCode.trim(),
        description: description.trim(),
        websiteUrl: null,
        imageBytes,
        onProgress: imageBytes ? setUploadProgress : undefined,
      });
      setTitle("");
      setMapCode("");
      setDescription("");
      handleRemoveImage();
      setUploadProgress(null);
      toast.success("Map code added!", {
        description: "Your map is now live for everyone to see.",
      });
    } catch {
      setUploadProgress(null);
      toast.error("Failed to submit map code.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      data-ocid="submit.panel"
      className="card-surface neon-border rounded-lg p-5 flex flex-col gap-4"
    >
      <div className="flex items-center gap-2 mb-1">
        <div className="p-1.5 rounded bg-neon-cyan/10 text-neon-cyan">
          <Plus className="w-4 h-4" />
        </div>
        <h2 className="font-display font-bold text-base uppercase tracking-widest text-foreground">
          Submit Your Map Code
        </h2>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label className="text-xs uppercase tracking-widest text-muted-foreground">
          Map Title *
        </Label>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Zombie Survival Arena"
          data-ocid="submit.input"
          className="bg-surface-3 border-border text-foreground placeholder:text-muted-foreground/50 focus:border-neon-cyan focus:ring-neon-cyan/30"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label className="text-xs uppercase tracking-widest text-muted-foreground">
          Map Code *
        </Label>
        <Input
          value={mapCode}
          onChange={(e) => setMapCode(e.target.value)}
          placeholder="e.g. 1234-5678-9012"
          data-ocid="submit.input"
          className="bg-surface-3 border-border text-neon-cyan placeholder:text-muted-foreground/50 font-mono focus:border-neon-cyan focus:ring-neon-cyan/30 tracking-wider"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label className="text-xs uppercase tracking-widest text-muted-foreground">
          Description (optional)
        </Label>
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your map..."
          rows={3}
          data-ocid="submit.textarea"
          className="bg-surface-3 border-border text-foreground placeholder:text-muted-foreground/50 focus:border-neon-cyan focus:ring-neon-cyan/30 resize-none"
        />
      </div>

      {/* Photo Upload */}
      <div className="flex flex-col gap-1.5">
        <Label className="text-xs uppercase tracking-widest text-muted-foreground">
          Map Photo (optional)
        </Label>

        {imagePreview ? (
          <div
            className="relative w-full rounded-md overflow-hidden neon-border"
            style={{ aspectRatio: "1280/574" }}
          >
            <img
              src={imagePreview}
              alt="Preview"
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={handleRemoveImage}
              data-ocid="submit.delete_button"
              className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 text-white hover:bg-destructive/80 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            {uploadProgress !== null && uploadProgress < 100 && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/50">
                <div
                  className="h-full bg-neon-cyan transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            )}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            data-ocid="submit.upload_button"
            className="w-full rounded-md border border-dashed border-neon-cyan/30 bg-surface-3 hover:border-neon-cyan/70 hover:bg-neon-cyan/5 transition-colors flex flex-col items-center justify-center gap-2 py-6 text-muted-foreground hover:text-neon-cyan"
            style={{ aspectRatio: "1280/574" }}
          >
            <UploadCloud className="w-8 h-8" />
            <span className="text-xs uppercase tracking-widest font-semibold">
              Upload Map Photo
            </span>
            <span className="text-[10px] opacity-60">
              1280 × 574 recommended
            </span>
            <div className="flex items-center gap-1 text-[10px] opacity-50">
              <ImageIcon className="w-3 h-3" /> PNG, JPG, WEBP
            </div>
          </button>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          data-ocid="submit.dropzone"
          className="hidden"
        />
      </div>

      <Button
        type="submit"
        data-ocid="submit.submit_button"
        disabled={createMutation.isPending}
        className="btn-neon w-full py-2.5 rounded-md text-sm"
      >
        {createMutation.isPending ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            {uploadProgress !== null && uploadProgress < 100
              ? `UPLOADING ${uploadProgress}%...`
              : "SUBMITTING..."}
          </>
        ) : (
          <>
            <Zap className="w-4 h-4 mr-2" /> ADD &amp; SHARE MAP
          </>
        )}
      </Button>
    </form>
  );
}

function LoadingSkeleton() {
  return (
    <div
      data-ocid="mapcode.loading_state"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {SKELETON_KEYS.map((sk) => (
        <div
          key={sk}
          className="card-surface rounded-lg p-5 flex flex-col gap-3"
        >
          <Skeleton className="h-4 w-3/4 bg-surface-3" />
          <Skeleton className="h-3 w-full bg-surface-3" />
          <Skeleton className="h-3 w-2/3 bg-surface-3" />
          <div className="flex justify-between items-center pt-2">
            <Skeleton className="h-6 w-24 bg-surface-3" />
            <Skeleton className="h-8 w-28 bg-surface-3" />
          </div>
        </div>
      ))}
    </div>
  );
}

function StatsPanel({ totalMaps }: { totalMaps: number }) {
  return (
    <div className="card-surface rounded-lg p-4 flex items-center justify-around text-center">
      <div>
        <p className="font-display font-bold text-2xl text-neon-cyan neon-text-glow">
          {totalMaps}
        </p>
        <p className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">
          Total Maps
        </p>
      </div>
      <div className="w-px h-8 bg-border" />
      <div>
        <p className="font-display font-bold text-2xl text-neon-cyan neon-text-glow">
          ∞
        </p>
        <p className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">
          Players
        </p>
      </div>
      <div className="w-px h-8 bg-border" />
      <div>
        <p className="font-display font-bold text-2xl text-neon-cyan neon-text-glow">
          100%
        </p>
        <p className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">
          Free
        </p>
      </div>
    </div>
  );
}

function PinModal({
  onSuccess,
  onClose,
}: {
  onSuccess: () => void;
  onClose: () => void;
}) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  const handleConfirm = () => {
    if (pin === ADMIN_PIN) {
      sessionStorage.setItem(SESSION_KEY, "admin");
      onSuccess();
    } else {
      setError("Wrong PIN. Try again.");
      setPin("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleConfirm();
    if (e.key === "Escape") onClose();
  };

  return (
    <motion.div
      key="pin-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        data-ocid="admin.modal"
        className="card-surface neon-border rounded-xl p-8 w-full max-w-sm mx-4 flex flex-col gap-5"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-neon-cyan/10 text-neon-cyan">
            <Lock className="w-5 h-5" />
          </div>
          <h2 className="font-display font-bold text-lg uppercase tracking-widest text-neon-cyan neon-text-glow">
            ADMIN ACCESS
          </h2>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs uppercase tracking-widest text-muted-foreground">
            Enter PIN
          </Label>
          <Input
            type="password"
            maxLength={4}
            value={pin}
            onChange={(e) => {
              setPin(e.target.value);
              setError("");
            }}
            onKeyDown={handleKeyDown}
            placeholder="••••"
            autoFocus
            data-ocid="admin.input"
            className="bg-surface-3 border-border text-foreground placeholder:text-muted-foreground/50 focus:border-neon-cyan focus:ring-neon-cyan/30 text-center tracking-[0.5em] text-lg font-mono"
          />
          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                data-ocid="admin.error_state"
                className="text-xs text-destructive mt-1"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            data-ocid="admin.cancel_button"
            className="flex-1 px-4 py-2.5 rounded-md text-xs font-bold uppercase tracking-widest border border-border text-muted-foreground hover:text-foreground hover:border-neon-cyan/50 transition-colors"
          >
            CANCEL
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            data-ocid="admin.confirm_button"
            className="flex-1 btn-neon px-4 py-2.5 rounded-md text-xs font-bold uppercase tracking-widest"
          >
            CONFIRM
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [logoClickCount, setLogoClickCount] = useState(0);
  const [isAdmin, setIsAdmin] = useState(
    () => sessionStorage.getItem(SESSION_KEY) === "admin",
  );
  const [showPinModal, setShowPinModal] = useState(false);
  const { data: backendEntries, isLoading } = useGetMapCodes();
  const deleteMutation = useDeleteMapCode();

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY) === "admin") {
      setIsAdmin(true);
    }
  }, []);

  const backendCodes = backendEntries ?? [];
  const allEntries = backendCodes.length > 0 ? backendCodes : SAMPLE_CODES;
  const isUsingBackend = backendCodes.length > 0;

  const filteredEntries = allEntries.filter(
    (e) =>
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.mapCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (e.description ?? "").toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleDelete = async (id: bigint) => {
    if (!isAdmin) return;
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Map code deleted.");
    } catch {
      toast.error("Failed to delete map code.");
    }
  };

  const handleLogoClick = () => {
    const next = logoClickCount + 1;
    if (next >= 5) {
      setShowPinModal(true);
      setLogoClickCount(0);
    } else {
      setLogoClickCount(next);
    }
  };

  const footerUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <div className="min-h-screen bg-background grid-bg relative">
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="absolute top-24 left-10 w-3 h-3 bg-neon-cyan/20 rounded-sm animate-float"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute top-1/3 right-16 w-2 h-2 bg-neon-blue/30 rounded-sm animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-1/3 left-1/4 w-4 h-4 bg-neon-cyan/10 rounded-sm animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-2/3 right-1/3 w-2 h-2 bg-neon-blue/20 rounded-sm animate-float"
          style={{ animationDelay: "0.5s" }}
        />
      </div>

      <div className="relative z-10">
        <header
          className="sticky top-0 z-50 border-b border-border/60 backdrop-blur-md"
          style={{ backgroundColor: "oklch(0.12 0.018 240 / 0.92)" }}
        >
          <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleLogoClick}
              data-ocid="nav.link"
              className="flex items-center gap-2.5 flex-shrink-0 cursor-pointer bg-transparent border-0 p-0"
            >
              <div className="p-1.5 rounded-md bg-neon-cyan/10 neon-border">
                <Grid3x3 className="w-5 h-5 text-neon-cyan" />
              </div>
              <span className="font-display font-bold text-lg uppercase tracking-widest neon-text-glow text-neon-cyan hidden sm:block">
                CRAFTLAND
              </span>
              <span className="font-display font-bold text-lg uppercase tracking-widest text-foreground hidden md:block">
                MAP CODES
              </span>
            </button>

            <div className="hidden md:flex items-center gap-1">
              {["Home", "Maps", "Submit Code", "Categories"].map((link) => (
                <button
                  key={link}
                  type="button"
                  data-ocid="nav.link"
                  className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-neon-cyan hover:bg-neon-cyan/5 rounded transition-colors"
                >
                  {link}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                data-ocid="nav.search_input"
                className="p-2 rounded-md text-muted-foreground hover:text-neon-cyan hover:bg-neon-cyan/5 transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </nav>
        </header>

        <section
          className="relative overflow-hidden py-20 sm:py-28"
          style={{
            background:
              "linear-gradient(to bottom, oklch(0.10 0.02 240), oklch(0.14 0.022 240))",
          }}
        >
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "url('/assets/generated/craftland-hero-new.dim_1400x400.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full neon-border bg-neon-cyan/5 text-neon-cyan text-xs font-semibold uppercase tracking-widest mb-6">
                <Zap className="w-3 h-3" />
                The Ultimate Map Code Hub
              </div>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-foreground mb-4 leading-none">
                Discover the Best{" "}
                <span className="text-neon-cyan neon-text-glow">CRAFTLAND</span>{" "}
                Maps
              </h1>
              <p className="text-muted-foreground text-base sm:text-lg mb-8 leading-relaxed">
                Browse, share, and copy Craftland map codes. Add your own
                creations and let the community explore.
              </p>

              <div className="flex gap-2 max-w-xl mx-auto">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search map codes, titles..."
                    data-ocid="hero.search_input"
                    className="pl-10 bg-surface-2 border-border text-foreground placeholder:text-muted-foreground/50 focus:border-neon-cyan h-11"
                  />
                </div>
                <button
                  type="button"
                  data-ocid="hero.button"
                  className="btn-neon px-5 py-2.5 rounded-md text-xs flex items-center gap-2 h-11"
                >
                  <MapIcon className="w-4 h-4" /> FIND MAPS
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-bold text-xl uppercase tracking-widest text-foreground flex items-center gap-2">
                  <span className="w-1 h-6 bg-neon-cyan rounded-full inline-block" />
                  {searchQuery ? "SEARCH RESULTS" : "FEATURED MAP CODES"}
                </h2>
                <span className="text-xs text-muted-foreground bg-surface-2 px-3 py-1 rounded-full border border-border">
                  {filteredEntries.length} maps
                </span>
              </div>

              {isLoading ? (
                <LoadingSkeleton />
              ) : filteredEntries.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  data-ocid="mapcode.empty_state"
                  className="card-surface neon-border rounded-lg p-12 text-center"
                >
                  <MapIcon className="w-12 h-12 text-neon-cyan/40 mx-auto mb-4" />
                  <h3 className="font-display font-bold text-lg uppercase tracking-wider text-foreground mb-2">
                    No maps found
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {searchQuery
                      ? "Try a different search term."
                      : "Be the first to add a map code!"}
                  </p>
                </motion.div>
              ) : (
                <div
                  data-ocid="mapcode.list"
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
                >
                  {filteredEntries.map((entry, i) => (
                    <MapCard
                      key={entry.id.toString()}
                      entry={entry}
                      index={i}
                      onDelete={
                        isAdmin && isUsingBackend ? handleDelete : undefined
                      }
                      isDeletable={isAdmin && isUsingBackend}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="w-full lg:w-80 xl:w-96 flex-shrink-0">
              <div className="sticky top-24">
                {isAdmin ? (
                  <div>
                    <SubmitForm />
                    <div className="mt-4">
                      <StatsPanel totalMaps={allEntries.length} />
                    </div>
                  </div>
                ) : (
                  <StatsPanel totalMaps={allEntries.length} />
                )}
              </div>
            </div>
          </div>
        </main>

        <footer className="border-t border-border mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-md bg-neon-cyan/10 neon-border">
                  <Grid3x3 className="w-4 h-4 text-neon-cyan" />
                </div>
                <div>
                  <p className="font-display font-bold text-sm uppercase tracking-widest text-neon-cyan">
                    CRAFTLAND MAP CODES
                  </p>
                  <p className="text-xs text-muted-foreground">
                    The ultimate Craftland code hub
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 text-xs text-muted-foreground">
                <button
                  type="button"
                  className="hover:text-neon-cyan transition-colors uppercase tracking-wider"
                >
                  About
                </button>
                <button
                  type="button"
                  className="hover:text-neon-cyan transition-colors uppercase tracking-wider"
                >
                  Terms
                </button>
                <button
                  type="button"
                  className="hover:text-neon-cyan transition-colors uppercase tracking-wider"
                >
                  Contact
                </button>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  data-ocid="footer.link"
                  className="p-2 rounded-md text-muted-foreground hover:text-neon-cyan hover:bg-neon-cyan/5 transition-colors"
                >
                  <SiDiscord className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  data-ocid="footer.link"
                  className="p-2 rounded-md text-muted-foreground hover:text-neon-cyan hover:bg-neon-cyan/5 transition-colors"
                >
                  <SiX className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  data-ocid="footer.link"
                  className="p-2 rounded-md text-muted-foreground hover:text-neon-cyan hover:bg-neon-cyan/5 transition-colors"
                >
                  <SiYoutube className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-border/50 text-center text-xs text-muted-foreground">
              © {new Date().getFullYear()} CRAFTLAND MAP CODES. Built with{" "}
              <span className="text-neon-cyan">♥</span> using{" "}
              <a
                href={footerUrl}
                className="hover:text-neon-cyan transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                caffeine.ai
              </a>
            </div>
          </div>
        </footer>
      </div>

      <AnimatePresence>
        {showPinModal && (
          <PinModal
            onSuccess={() => {
              setIsAdmin(true);
              setShowPinModal(false);
              toast.success("Admin access granted!");
            }}
            onClose={() => setShowPinModal(false)}
          />
        )}
      </AnimatePresence>

      <Toaster position="bottom-right" theme="dark" />
    </div>
  );
}

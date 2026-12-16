import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Briefcase,
  Check,
  Copy,
  Database,
  Download,
  FileSpreadsheet,
  FileText,
  FolderDown,
  GraduationCap,
  Image as ImageIcon,
  Linkedin,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  Phone,
  Play,
  RotateCw,
  Trash2,
  Upload,
  Video,
  X,
} from "lucide-react";
import { Coverflow } from "./components/Coverflow";
import { SkillOrbitShowcase } from "./components/SkillOrbitShowcase";
import { PortraitShowcase } from "./components/VisualAssets";
import {
  downloadStoredExcelFile,
  formatFileSize,
  loadAllProjectExcelFiles,
  loadAllProjectVideoFiles,
  parseExcelArrayBuffer,
  removeProjectExcelFile,
  removeProjectVideoFile,
  saveProjectExcelFile,
  saveProjectVideoFile,
  type StoredExcelFile,
  type StoredVideoFile,
} from "./utils/projectFiles";
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skillBars,
  skills,
  stats,
  type CertificationItem,
  type EducationItem,
  type ProjectItem,
  type ProjectKind,
} from "./data/portfolio";

const nav = [
  ["about", "About"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["certifications", "Certifications"],
  ["education", "Education"],
] as const;

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Heading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal className="mb-12">
      <p className="font-mono text-sm font-medium text-primary">{kicker}</p>
      <h2 className="mt-2 max-w-2xl font-display text-4xl font-bold tracking-tight text-balance md:text-5xl">
        {title}
      </h2>
    </Reveal>
  );
}

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.35 });
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!inView) {
      setV(0);
      return;
    }
    const c = animate(0, to, {
      duration: 1.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (x) => setV(Math.round(x)),
    });
    return () => c.stop();
  }, [inView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {v}
      {suffix}
    </span>
  );
}

function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 220, damping: 22 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 220, damping: 22 });

  return (
    <motion.div
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}


const kindIcon: Record<ProjectKind, typeof BarChart3> = {
  Excel: FileSpreadsheet,
  "Power BI": BarChart3,
  SQL: Database,
  Report: FileText,
};

const filters = ["All", "Power BI", "Excel"] as const;

function DashboardPreviewArtwork({ kind }: { kind: ProjectKind }) {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-slate-50 via-white to-sky/40 p-4">
      <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
        <span>{kind} Dashboard</span>
        <span className="text-primary">Preview</span>
      </div>

      <div className="my-3 grid flex-1 grid-cols-3 gap-2.5">
        <div className="col-span-2 flex flex-col justify-between rounded-xl border border-border/80 bg-white p-3 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="h-2 w-16 rounded-full bg-navy/80" />
            <span className="h-2 w-8 rounded-full bg-primary/60" />
          </div>
          <div className="mt-3 flex h-24 items-end gap-2">
            {[45, 72, 58, 86, 68, 95].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-brand opacity-85"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-1 flex-col justify-center rounded-xl border border-border/80 bg-white p-2.5 shadow-2xs">
            <span className="block h-1.5 w-8 rounded-full bg-muted-foreground/40" />
            <span className="mt-2 block font-display text-base font-bold text-primary">99%</span>
          </div>
          <div className="flex flex-1 flex-col justify-center rounded-xl border border-border/80 bg-navy p-2.5 text-white shadow-2xs">
            <span className="block h-1.5 w-8 rounded-full bg-white/30" />
            <span className="mt-2 block font-display text-base font-bold text-accent">KPI</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
        <span>Interactive Analytics Layout</span>
        <span className="font-mono text-primary">Live View</span>
      </div>
    </div>
  );
}

function getProjectImageStorageKey(projectId: string) {
  return `vishal_project_preview_${projectId}`;
}

function downloadProjectExcelCsv(project: ProjectItem) {
  const rows = [
    ["Project Title", "Category", "Client", "Period", "Key Metric"],
    [project.title, project.kind, project.client, project.period, project.metric],
    [],
    ["Impact Highlights"],
    ...project.impact.map((item) => [item]),
    [],
    ["Tags", ...project.tags],
  ];
  const csv = rows
    .map((r) => r.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${project.id}-sheet.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function downloadProjectPackage(project: ProjectItem) {
  const content = [
    `${project.title}`,
    `Category: ${project.kind} | Client: ${project.client} | Period: ${project.period}`,
    `Key Impact Metric: ${project.metric}`,
    ``,
    `Summary:`,
    project.desc,
    ``,
    `Business Challenge:`,
    project.problem,
    ``,
    `Analytical Approach:`,
    project.approach,
    ``,
    `Measured Impact:`,
    ...project.impact.map((item, idx) => `${idx + 1}. ${item}`),
    ``,
    `${project.snippetLabel}:`,
    project.snippetCode,
  ].join("\n");

  const blob = new Blob([content], { type: "text/plain;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${project.id}-project.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function FlipProjectCard({
  project,
  index,
  isSelected,
  customImage,
  hasCustomVideo,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  isSelected: boolean;
  customImage: string | null;
  hasCustomVideo: boolean;
  onSelect: (project: ProjectItem) => void;
}) {
  const Icon = kindIcon[project.kind];
  const [flipped, setFlipped] = useState(false);
  const flipTimerRef = useRef<number | null>(null);

  const clearFlipTimer = () => {
    if (flipTimerRef.current !== null) {
      window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearFlipTimer();
  }, []);

  const handleMouseEnter = () => {
    clearFlipTimer();
    setFlipped(true);
    flipTimerRef.current = window.setTimeout(() => {
      setFlipped(false);
      flipTimerRef.current = null;
    }, 2600);
  };

  const handleMouseLeave = () => {
    clearFlipTimer();
    setFlipped(false);
  };

  const previewImage = customImage ?? project.image ?? null;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      aria-label={`Open ${project.title} dashboard showcase`}
      className="h-[340px] cursor-pointer [perspective:1200px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full [transform-style:preserve-3d]"
      >
        {/* Front Face */}
        <div
          className={`absolute inset-0 flex h-full w-full flex-col justify-between rounded-3xl border bg-card p-6 text-left shadow-soft transition-colors duration-200 [backface-visibility:hidden] ${
            isSelected ? "border-primary ring-2 ring-primary/25" : "border-border"
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="grid size-12 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground">
                <Icon className="size-6" />
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {project.kind} · {project.period}
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-navy">
              {project.title}
            </h3>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
              {project.desc}
            </p>
            <p className="mt-3 truncate text-xs text-muted-foreground">
              {project.tags.join(" · ")}
            </p>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-3.5">
            <span className="truncate font-mono text-xs font-medium text-primary">
              ▲ {project.metric}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-navy">
              {project.video || hasCustomVideo ? (
                <>
                  <Play className="size-3 text-primary" />
                  <span>Preview</span>
                </>
              ) : (
                <>
                  <Maximize2 className="size-3 text-primary" />
                  <span>Open</span>
                </>
              )}
            </span>
          </div>
        </div>

        {/* Back Face — Hover Preview */}
        <div className="absolute inset-0 flex h-full w-full flex-col overflow-hidden rounded-3xl border-2 border-neutral-950 bg-white p-3 text-left shadow-soft [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-border/70 bg-white p-2.5">
            {previewImage ? (
              <>
                <div className="shrink-0 overflow-hidden rounded-xl border border-border/70 bg-slate-50">
                  <img
                    src={previewImage}
                    alt={project.imageLabel ?? `${project.title} dashboard`}
                    className="max-h-[148px] w-full object-contain object-top"
                  />
                </div>

                <div className="mt-2.5 flex min-h-0 flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold tracking-wider text-primary uppercase">
                        Key Findings
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-neutral-950 px-2 py-0.5 text-[10px] font-medium text-white">
                        <Maximize2 className="size-2.5" />
                        <span>Expand</span>
                      </span>
                    </div>
                    <ul className="mt-1.5 space-y-1">
                      {project.impact.slice(0, 3).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-1.5 text-[11px] leading-snug text-navy/90"
                        >
                          <Check className="mt-0.5 size-3 shrink-0 text-primary" />
                          <span className="line-clamp-2">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            ) : (
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                <DashboardPreviewArtwork kind={project.kind} />
                <span className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-lg bg-neutral-950/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                  <Maximize2 className="size-3" />
                  <span>Click to Expand</span>
                </span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectLightbox({
  project,
  customImage,
  excelFile,
  videoFile,
  onUploadImage,
  onUploadExcel,
  onRemoveExcel,
  onUploadVideo,
  onRemoveVideo,
  onClose,
}: {
  project: ProjectItem | null;
  customImage: string | null;
  excelFile: StoredExcelFile | null;
  videoFile: StoredVideoFile | null;
  onUploadImage: (projectId: string, dataUrl: string) => void;
  onUploadExcel: (projectId: string, file: File) => void;
  onRemoveExcel: (projectId: string) => void;
  onUploadVideo: (projectId: string, file: File) => void;
  onRemoveVideo: (projectId: string) => void;
  onClose: () => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const excelInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const [mediaTab, setMediaTab] = useState<"image" | "video" | "excel">("image");
  const [activeSheetIdx, setActiveSheetIdx] = useState(0);
  const [customVideoUrl, setCustomVideoUrl] = useState<string | null>(null);

  useEffect(() => {
    setMediaTab("image");
    setActiveSheetIdx(0);
  }, [project?.id]);

  useEffect(() => {
    setActiveSheetIdx(0);
  }, [project?.id, excelFile?.name]);

  useEffect(() => {
    if (!videoFile) {
      setCustomVideoUrl(null);
      return;
    }
    const blob = new Blob([videoFile.data], {
      type: videoFile.mimeType || "video/mp4",
    });
    const url = URL.createObjectURL(blob);
    setCustomVideoUrl(url);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [videoFile]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!project) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onUploadImage(project.id, reader.result);
        setMediaTab("image");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExcelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!project) return;
    const file = e.target.files?.[0];
    if (!file) return;
    onUploadExcel(project.id, file);
    setMediaTab("excel");
    e.target.value = "";
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!project) return;
    const file = e.target.files?.[0];
    if (!file) return;
    onUploadVideo(project.id, file);
    setMediaTab("video");
    e.target.value = "";
  };

  const sheets = excelFile?.sheets ?? [];
  const activeSheet = sheets[activeSheetIdx] ?? sheets[0] ?? null;

  const previewImage = project ? customImage ?? project.image ?? null : null;
  const activeVideoUrl = customVideoUrl ?? project?.video ?? null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-border bg-card p-4 shadow-2xl sm:p-6"
          >
            <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-medium text-primary">
                  {project.kind} · {project.client} · {project.period}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-0.5 font-display text-xl font-bold text-navy sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div className="inline-flex flex-wrap items-center rounded-xl bg-muted p-1">
                  <button
                    type="button"
                    onClick={() => setMediaTab("image")}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      mediaTab === "image"
                        ? "bg-navy text-navy-foreground shadow-xs"
                        : "text-muted-foreground hover:text-navy"
                    }`}
                  >
                    <ImageIcon className="size-3.5" />
                    <span>{project.imageLabel ?? "Dashboard Image"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMediaTab("video")}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      mediaTab === "video"
                        ? "bg-navy text-navy-foreground shadow-xs"
                        : "text-muted-foreground hover:text-navy"
                    }`}
                  >
                    <Play className="size-3.5" />
                    <span>
                      {videoFile
                        ? "Dashboard Video"
                        : project.videoLabel ?? (project.video ? "Dashboard Video" : "Add Video")}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMediaTab("excel")}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      mediaTab === "excel"
                        ? "bg-emerald-700 text-white shadow-xs"
                        : "text-emerald-800 hover:bg-emerald-100/80"
                    }`}
                  >
                    <FileSpreadsheet className="size-3.5" />
                    <span>{excelFile ? "Excel Data (Attached)" : "Excel Data (.xlsx)"}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close dashboard window"
                  className="grid size-9 place-items-center rounded-xl border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="size-5" />
                </button>
              </div>
            </div>

            <input
              ref={excelInputRef}
              type="file"
              accept=".xlsx,.xls,.xlsm,.xlsb,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv"
              onChange={handleExcelChange}
              className="hidden"
              aria-label={`Upload Excel workbook for ${project.title}`}
            />

            <input
              ref={videoInputRef}
              type="file"
              accept="video/*"
              onChange={handleVideoChange}
              className="hidden"
              aria-label={`Upload demo video for ${project.title}`}
            />

            {/* Framed Large Window Content */}
            <div className="rounded-2xl bg-slate-100 p-2.5 sm:p-4">
              <div className="relative overflow-hidden rounded-xl border-2 border-neutral-950 bg-white p-2 shadow-sm sm:p-3">
                {mediaTab === "video" ? (
                  activeVideoUrl ? (
                    <div className="space-y-2.5">
                      <video
                        key={activeVideoUrl}
                        src={activeVideoUrl}
                        poster={previewImage ?? undefined}
                        controls
                        playsInline
                        preload="metadata"
                        className="aspect-[16/9] max-h-[60vh] w-full rounded-lg bg-slate-950 object-contain"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-muted-foreground">
                        <span className="font-mono font-medium text-navy">
                          {videoFile
                            ? `${videoFile.name} (${formatFileSize(videoFile.size)})`
                            : `${project.videoLabel ?? project.title} · MP4 Video Walkthrough`}
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => videoInputRef.current?.click()}
                            className="inline-flex items-center gap-1 rounded-lg border border-border bg-white px-2.5 py-1 font-medium text-navy transition-colors hover:border-primary hover:text-primary"
                          >
                            <Upload className="size-3" />
                            <span>{videoFile ? "Change Video" : "Replace Video"}</span>
                          </button>
                          {videoFile && (
                            <button
                              type="button"
                              onClick={() => onRemoveVideo(project.id)}
                              aria-label="Remove uploaded video"
                              className="inline-flex items-center gap-1 rounded-lg border border-border bg-white px-2 py-1 font-medium text-muted-foreground transition-colors hover:border-red-300 hover:text-red-600"
                            >
                              <Trash2 className="size-3" />
                              <span>Remove</span>
                            </button>
                          )}
                          <a
                            href={activeVideoUrl}
                            download={videoFile?.name ?? `${project.videoLabel ?? project.title}.mp4`}
                            className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
                          >
                            <Download className="size-3.5" />
                            <span>Download Video</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-primary/35 bg-sky/20 p-6 text-center">
                      <div className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                        <Video className="size-6" />
                      </div>
                      <h4 className="mt-3 font-display text-lg font-bold text-navy">
                        Add Dashboard Demo Video (.mp4 / .webm / .mov)
                      </h4>
                      <p className="mt-1.5 max-w-md text-xs leading-relaxed text-muted-foreground">
                        Upload your dashboard walkthrough video from your device to play it directly
                        inside this showcase window.
                      </p>
                      <button
                        type="button"
                        onClick={() => videoInputRef.current?.click()}
                        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-navy-foreground shadow-xs transition-colors hover:bg-primary"
                      >
                        <Upload className="size-4" />
                        <span>Upload Video</span>
                      </button>
                    </div>
                  )
                ) : mediaTab === "excel" ? (
                  <div className="min-h-[300px] p-2 sm:p-3">
                    {excelFile ? (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs">
                          <div className="flex min-w-0 items-center gap-2 text-emerald-950">
                            <FileSpreadsheet className="size-4 shrink-0 text-emerald-600" />
                            <span className="truncate font-semibold">{excelFile.name}</span>
                            <span className="shrink-0 font-mono text-[11px] text-emerald-700">
                              ({formatFileSize(excelFile.size)})
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => downloadStoredExcelFile(excelFile)}
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1.5 font-semibold text-white transition-colors hover:bg-emerald-800"
                            >
                              <Download className="size-3" />
                              <span>Download .xlsx</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => excelInputRef.current?.click()}
                              className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-white px-2.5 py-1.5 font-medium text-emerald-900 transition-colors hover:bg-emerald-100"
                            >
                              <Upload className="size-3" />
                              <span>Change</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onRemoveExcel(project.id)}
                              aria-label="Remove attached Excel file"
                              className="inline-flex items-center gap-1 rounded-lg border border-border bg-white px-2 py-1.5 font-medium text-muted-foreground transition-colors hover:border-red-300 hover:text-red-600"
                            >
                              <Trash2 className="size-3" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>

                        {sheets.length > 0 && activeSheet ? (
                          <div className="space-y-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-1.5">
                                {sheets.map((sheet, idx) => (
                                  <button
                                    key={sheet.name}
                                    type="button"
                                    onClick={() => setActiveSheetIdx(idx)}
                                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                                      idx === activeSheetIdx
                                        ? "bg-navy text-navy-foreground"
                                        : "border border-border bg-slate-50 text-navy hover:bg-muted"
                                    }`}
                                  >
                                    {sheet.name}
                                  </button>
                                ))}
                              </div>
                              <span className="font-mono text-[11px] text-muted-foreground">
                                Showing {activeSheet.rows.length} of {activeSheet.totalRows} rows
                              </span>
                            </div>

                            <div className="max-h-[45vh] overflow-auto rounded-xl border border-border bg-white">
                              {activeSheet.headers.length > 0 ? (
                                <table className="w-full border-collapse text-left text-xs">
                                  <thead className="sticky top-0 z-10 bg-navy text-navy-foreground">
                                    <tr>
                                      <th className="border-b border-navy/20 px-3 py-2 font-mono text-[11px] font-semibold opacity-75">
                                        #
                                      </th>
                                      {activeSheet.headers.map((head, colIdx) => (
                                        <th
                                          key={`${head}-${colIdx}`}
                                          className="whitespace-nowrap border-b border-navy/20 px-3 py-2 font-display font-semibold"
                                        >
                                          {head}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-border/70">
                                    {activeSheet.rows.map((row, rowIdx) => (
                                      <tr
                                        key={rowIdx}
                                        className={rowIdx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
                                      >
                                        <td className="px-3 py-1.5 font-mono text-[11px] tabular-nums text-muted-foreground">
                                          {rowIdx + 1}
                                        </td>
                                        {row.map((cell, cellIdx) => (
                                          <td
                                            key={cellIdx}
                                            className="max-w-[220px] truncate whitespace-nowrap px-3 py-1.5 tabular-nums text-navy"
                                            title={cell}
                                          >
                                            {cell}
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              ) : (
                                <div className="p-6 text-center text-xs text-muted-foreground">
                                  <p className="font-medium text-navy">
                                    {/dashboard|chart|pivot/i.test(activeSheet.name)
                                      ? "This sheet contains Excel visual charts or Pivot layout objects that cannot render as a plain browser table."
                                      : "This worksheet has no tabular rows to preview."}
                                  </p>
                                  <p className="mt-1">
                                    Use <span className="font-semibold text-emerald-700">Download .xlsx</span> above to view all charts and Pivot Tables in Excel.
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div className="rounded-xl border border-border bg-slate-50 p-6 text-center text-xs text-muted-foreground">
                            Workbook attached ({excelFile.name}). Click{" "}
                            <span className="font-semibold text-navy">Download .xlsx</span> above to
                            open the original file.
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex min-h-[280px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-emerald-300 bg-emerald-50/40 p-6 text-center">
                        <div className="grid size-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-700">
                          <FileSpreadsheet className="size-6" />
                        </div>
                        <h4 className="mt-3 font-display text-lg font-bold text-navy">
                          Attach Source Excel Workbook (.xlsx / .xls / .csv)
                        </h4>
                        <p className="mt-1.5 max-w-md text-xs leading-relaxed text-muted-foreground">
                          Select your original Excel file from your computer to preview all sheets
                          and data rows right here and enable direct workbook downloads.
                        </p>
                        <button
                          type="button"
                          onClick={() => excelInputRef.current?.click()}
                          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-800"
                        >
                          <Upload className="size-4" />
                          <span>Select Excel File (.xlsx)</span>
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="relative">
                    {previewImage ? (
                      <img
                        src={previewImage}
                        alt={project.imageLabel ?? `${project.title} full dashboard`}
                        className="max-h-[62vh] w-full rounded-lg object-contain"
                      />
                    ) : (
                      <div className="aspect-[16/9] max-h-[62vh] w-full overflow-hidden rounded-lg">
                        <DashboardPreviewArtwork kind={project.kind} />
                      </div>
                    )}

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                      aria-label={`Upload dashboard screenshot for ${project.title}`}
                    />

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-xl bg-neutral-950/90 px-3 py-2 text-xs font-medium text-white shadow-sm backdrop-blur-sm transition-colors hover:bg-primary"
                    >
                      <Upload className="size-3.5" />
                      <span>
                        {customImage
                          ? "Change Dashboard Image"
                          : previewImage
                            ? "Replace Image"
                            : "Upload Dashboard Image"}
                      </span>
                    </button>
                  </div>
                )}
              </div>
              {mediaTab === "image" && previewImage && project.imageLabel && (
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-muted-foreground">
                  <span className="font-mono font-medium text-navy">{project.imageLabel}</span>
                  <a
                    href={previewImage}
                    download={`${project.imageLabel}.png`}
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                  >
                    <Download className="size-3.5" />
                    <span>Download {project.imageLabel}</span>
                  </a>
                </div>
              )}
            </div>

            {/* Bottom Info + Download Actions */}
            <div className="mt-5 flex flex-col gap-5 border-t border-border/80 pt-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <p className="text-sm leading-relaxed text-muted-foreground">{project.desc}</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="font-mono font-medium text-primary">▲ {project.metric}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.tags.join(" · ")}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    excelFile
                      ? downloadStoredExcelFile(excelFile)
                      : downloadProjectExcelCsv(project)
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-semibold text-navy shadow-xs transition-colors hover:border-primary hover:text-primary whitespace-nowrap shrink-0"
                >
                  <FileSpreadsheet className="size-4 text-emerald-600" />
                  <span>{excelFile ? "Download Excel (.xlsx)" : "Download Excel Sheet"}</span>
                  <Download className="size-3.5 text-muted-foreground" />
                </button>

                <button
                  type="button"
                  onClick={() => downloadProjectPackage(project)}
                  className="inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-navy-foreground shadow-xs transition-colors hover:bg-primary whitespace-nowrap shrink-0"
                >
                  <FolderDown className="size-4" />
                  <span>Download Project</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ProjectsSection({
  selectedProjectId,
  projectImages,
  projectVideoIds,
  onSelectProject,
}: {
  selectedProjectId: string | null;
  projectImages: Record<string, string>;
  projectVideoIds: Record<string, boolean>;
  onSelectProject: (project: ProjectItem) => void;
}) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const list = projects.filter((p) => filter === "All" || p.kind === filter);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-24">
      <Heading kicker="02 — Work" title="Projects & Dashboards" />
      <div className="mb-8 inline-flex flex-wrap gap-1.5 rounded-2xl bg-muted p-1.5">
        {filters.map((x) => (
          <button
            key={x}
            type="button"
            onClick={() => setFilter(x)}
            className={`relative rounded-xl px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              filter === x ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {filter === x && (
              <motion.span
                layoutId="project-filter-pill"
                className="absolute inset-0 rounded-xl bg-primary"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            <span className="relative">{x}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p, idx) => (
          <FlipProjectCard
            key={p.id}
            project={p}
            index={idx}
            isSelected={selectedProjectId === p.id}
            customImage={projectImages[p.id] ?? null}
            hasCustomVideo={Boolean(projectVideoIds[p.id])}
            onSelect={onSelectProject}
          />
        ))}
      </motion.div>
    </section>
  );
}

function FlipCertificateCard({
  cert,
  active,
  flipped,
  onToggleFlip,
  onResetFlip,
  onZoom,
}: {
  cert: CertificationItem;
  active: boolean;
  flipped: boolean;
  onToggleFlip: () => void;
  onResetFlip: () => void;
  onZoom: (c: CertificationItem) => void;
}) {
  useEffect(() => {
    if (!active && flipped) {
      onResetFlip();
    }
  }, [active, flipped, onResetFlip]);

  const isFlipped = active && flipped;

  return (
    <div
      onClick={(e) => {
        if (!active) return;
        e.stopPropagation();
        onToggleFlip();
      }}
      role={active ? "button" : undefined}
      tabIndex={active ? 0 : undefined}
      onKeyDown={(e) => {
        if (!active) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          onToggleFlip();
        }
      }}
      aria-label={
        active
          ? `${cert.title} certificate — click to ${isFlipped ? "view certificate front" : "view learnings and certificate details"}`
          : undefined
      }
      className="h-[330px] w-full [perspective:1200px] sm:h-[465px]"
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full [transform-style:preserve-3d]"
      >
        {/* Front Face — Cropped Certificate Photo */}
        <div
          className={`absolute inset-0 flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl bg-card p-3 transition-shadow [backface-visibility:hidden] sm:p-4 ${
            active
              ? "border-2 border-neutral-950 shadow-soft ring-2 ring-neutral-900/15"
              : "border border-border/80"
          }`}
        >
          <div className="group relative flex-1 min-h-0 overflow-hidden rounded-xl border-2 border-neutral-950 bg-white p-2 shadow-[0_6px_18px_-8px_rgba(0,0,0,0.28)] sm:p-3">
            <img
              src={cert.image}
              alt={`${cert.title} certificate`}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full rounded-lg object-contain"
            />
            {active && (
              <>
                <span className="pointer-events-none absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-lg bg-neutral-950/85 px-2.5 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm">
                  <RotateCw className="size-3" />
                  <span>Flip for details</span>
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onZoom(cert);
                  }}
                  aria-label={`Zoom ${cert.title} certificate`}
                  className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg bg-neutral-950/90 px-2.5 py-1.5 text-[11px] font-medium text-white opacity-95 backdrop-blur-sm transition-opacity hover:opacity-100"
                >
                  <Maximize2 className="size-3" />
                  <span>View</span>
                </button>
              </>
            )}
          </div>

          <div className="flex shrink-0 items-center justify-between gap-3 px-1 pt-3 pb-0.5">
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-navy sm:text-base">
                {cert.title}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {cert.issuer} · {cert.year}
              </p>
            </div>
            {active && cert.link && (
              <a
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-navy px-3.5 py-1.5 text-xs font-semibold text-navy-foreground transition-colors hover:bg-primary whitespace-nowrap"
              >
                Verify <ArrowUpRight className="size-3" />
              </a>
            )}
          </div>
        </div>

        {/* Back Face — What I Learned First + Certificate No. & VK Details */}
        <div className="absolute inset-0 flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border-2 border-neutral-950 bg-card p-4 text-left shadow-soft [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-6">
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex items-center justify-between gap-3 border-b border-border/80 pb-2.5">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-primary uppercase sm:text-xs">
                What I Learned
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg border border-border bg-muted px-2.5 py-1 text-[11px] font-medium text-navy whitespace-nowrap shrink-0">
                <RotateCw className="size-3 text-primary" />
                <span>Flip back</span>
              </span>
            </div>

            <h3 className="mt-2.5 font-display text-base font-bold leading-snug text-navy sm:text-xl">
              {cert.title}
            </h3>

            <ul className="mt-2.5 flex-1 space-y-1.5 overflow-y-auto pr-1 sm:mt-3 sm:space-y-2">
              {cert.learnings.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-relaxed text-navy/90 sm:text-sm"
                >
                  <Check className="mt-0.5 size-3.5 shrink-0 text-primary sm:size-4" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-3 shrink-0 space-y-2.5 border-t border-border/80 pt-3">
            <div className="grid grid-cols-2 gap-x-3 gap-y-2 rounded-xl border border-neutral-900/15 bg-slate-50/90 p-2.5 text-[11px] sm:p-3 sm:text-xs">
              <div className="min-w-0">
                <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                  Recipient (VK)
                </p>
                <p className="truncate font-semibold text-navy">
                  {cert.recipient ?? profile.name} (VK)
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                  Certificate No.
                </p>
                <p className="truncate font-mono font-semibold tabular-nums text-navy">
                  {cert.credentialId}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                  Issued By
                </p>
                <p className="truncate font-medium text-navy">
                  {cert.issuer} · {cert.year}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                  Skills
                </p>
                <p className="truncate font-medium text-primary">{cert.skills.join(" · ")}</p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onZoom(cert);
                }}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:border-primary hover:text-primary whitespace-nowrap shrink-0"
              >
                <Maximize2 className="size-3" />
                <span>View Photo</span>
              </button>

              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 rounded-full bg-navy px-3.5 py-1.5 text-xs font-semibold text-navy-foreground transition-colors hover:bg-primary whitespace-nowrap shrink-0"
                >
                  Verify <ArrowUpRight className="size-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function CertificateLightbox({
  cert,
  onClose,
}: {
  cert: CertificationItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!cert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cert, onClose]);

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-3xl border border-border bg-card p-4 shadow-2xl sm:p-6"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h3 id="cert-modal-title" className="font-display text-xl font-bold text-navy sm:text-2xl">
                  {cert.title}
                </h3>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {cert.issuer} · {cert.year} · ID {cert.credentialId}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-navy-foreground transition-colors hover:bg-primary whitespace-nowrap"
                  >
                    Open Drive Link <ArrowUpRight className="size-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="grid size-9 place-items-center rounded-xl border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="size-5" />
                </button>
              </div>
            </div>

            {cert.image && (
              <div className="rounded-2xl bg-slate-100 p-3 sm:p-4">
                <div className="overflow-hidden rounded-xl border-2 border-neutral-950 bg-white p-2.5 shadow-sm sm:p-3.5">
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    referrerPolicy="no-referrer"
                    className="max-h-[70vh] w-full rounded-lg object-contain"
                  />
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MarksheetLightbox({
  edu,
  onClose,
}: {
  edu: EducationItem | null;
  onClose: () => void;
}) {
  const [marksheets, setMarksheets] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const item of education) {
      try {
        const saved = window.localStorage.getItem(`vishal_marksheet_${item.degree}`);
        if (saved) initial[item.degree] = saved;
      } catch {
        // Ignore storage errors cleanly
      }
    }
    return initial;
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!edu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [edu, onClose]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!edu) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        const dataUrl = reader.result;
        setMarksheets((prev) => ({ ...prev, [edu.degree]: dataUrl }));
        try {
          window.localStorage.setItem(`vishal_marksheet_${edu.degree}`, dataUrl);
        } catch {
          // Ignore storage quota errors cleanly
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const uploadedImg = edu ? marksheets[edu.degree] || edu.marksheetImage : undefined;

  return (
    <AnimatePresence>
      {edu && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="marksheet-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-border bg-card p-4 shadow-2xl sm:p-6"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-medium text-primary">
                  Academic Marksheet · {edu.year}
                </p>
                <h3
                  id="marksheet-modal-title"
                  className="mt-0.5 font-display text-xl font-bold text-navy sm:text-2xl"
                >
                  {edu.degree}
                </h3>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {edu.school} · Score: {edu.score}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleUpload}
                  className="hidden"
                  aria-label={`Upload marksheet for ${edu.degree}`}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-navy-foreground transition-colors hover:bg-primary whitespace-nowrap"
                >
                  <Upload className="size-3.5" />
                  <span>{uploadedImg ? "Change Marksheet" : "Upload Marksheet"}</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close marksheet preview"
                  className="grid size-9 place-items-center rounded-xl border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="size-5" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-100 p-3 sm:p-4">
              {uploadedImg ? (
                <div className="space-y-3">
                  <div className="w-full overflow-hidden rounded-xl border-2 border-neutral-950 bg-white p-1.5 shadow-sm sm:p-2">
                    <img
                      src={uploadedImg}
                      alt={`${edu.degree} marksheet`}
                      className="block h-auto w-full rounded-lg"
                    />
                  </div>

                  <div className="rounded-xl border border-neutral-900/15 bg-white p-3.5 shadow-sm sm:p-4">
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      <div className="min-w-0">
                        <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                          Candidate
                        </p>
                        <p className="mt-0.5 truncate font-display text-sm font-bold text-navy">
                          {profile.name}
                        </p>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                          Qualification
                        </p>
                        <p className="mt-0.5 truncate font-display text-sm font-bold text-navy">
                          {edu.degree}
                        </p>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                          Completed Year
                        </p>
                        <p className="mt-0.5 truncate font-mono text-sm font-semibold text-primary">
                          {edu.year}
                        </p>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                          Result &amp; Institution
                        </p>
                        <p className="mt-0.5 truncate text-sm font-semibold text-navy">
                          {edu.score} · {edu.school}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-2.5 text-xs text-muted-foreground">
                      <span className="font-medium text-navy/80">{edu.focus}</span>
                      <span className="inline-flex items-center gap-1 font-mono font-medium text-emerald-700">
                        <Check className="size-3.5" />
                        <span>Verified Academic Record</span>
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="overflow-hidden rounded-xl border-2 border-neutral-950 bg-white p-2.5 shadow-sm sm:p-3.5">
                  <div className="flex flex-col justify-between rounded-lg border border-border bg-gradient-to-b from-slate-50 to-white p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
                      <div>
                        <p className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
                          Statement of Marks &amp; Qualification
                        </p>
                        <h4 className="mt-1 font-display text-2xl font-bold text-navy">
                          {edu.school}
                        </h4>
                      </div>
                      <GraduationCap className="size-9 shrink-0 text-primary" />
                    </div>

                    <div className="my-6 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-xl border border-border/80 bg-white p-4">
                        <p className="text-xs text-muted-foreground">Candidate Name</p>
                        <p className="mt-1 font-display text-lg font-bold text-navy">
                          {profile.name}
                        </p>
                      </div>
                      <div className="rounded-xl border border-border/80 bg-white p-4">
                        <p className="text-xs text-muted-foreground">Qualification / Degree</p>
                        <p className="mt-1 font-display text-lg font-bold text-navy">
                          {edu.degree}
                        </p>
                      </div>
                      <div className="rounded-xl border border-border/80 bg-white p-4">
                        <p className="text-xs text-muted-foreground">Year of Completion</p>
                        <p className="mt-1 font-mono text-base font-semibold text-navy">
                          {edu.year}
                        </p>
                      </div>
                      <div className="rounded-xl border border-border/80 bg-white p-4">
                        <p className="text-xs text-muted-foreground">Result / Aggregate Score</p>
                        <p className="mt-1 font-display text-2xl font-bold tabular-nums text-primary">
                          {edu.score}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
                      <span>Focus: {edu.focus}</span>
                      <span className="font-mono text-emerald-700">Verified Academic Record</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 78%", "end 72%"],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 65, damping: 24 });

  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-24">
      <Heading kicker="03 — Journey" title="Experience" />

      <div ref={timelineRef} className="relative space-y-14 pl-10 md:pl-14">
        {/* Static Track Line */}
        <div
          aria-hidden="true"
          className="absolute top-4 bottom-2 left-4 w-0.5 -translate-x-1/2 rounded-full bg-border"
        />

        {/* Scroll-Driven Filling Line */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: lineScaleY, transformOrigin: "top" }}
          className="absolute top-4 bottom-2 left-4 w-0.5 -translate-x-1/2 rounded-full bg-gradient-brand"
        />

        {/* End Anchor Dot where timeline finishes */}
        <span
          aria-hidden="true"
          className="absolute bottom-1 left-4 size-2.5 -translate-x-1/2 rounded-full border-2 border-primary bg-background"
        />

        {experience.map((e) => (
          <div key={e.org} className="relative">
            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-1 -left-10 z-10 grid size-8 place-items-center rounded-full bg-gradient-brand text-primary-foreground shadow-sm md:-left-14"
            >
              <Briefcase className="size-4" />
            </motion.span>

            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-mono text-sm font-medium text-primary">
                {e.period} · {e.location}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-navy sm:text-3xl">
                {e.role}
              </h3>
              <p className="text-sm font-medium text-muted-foreground">{e.org}</p>
            </motion.div>

            <ul className="mt-5 space-y-3">
              {e.points.map((p, idx) => (
                <motion.li
                  key={p}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-35px" }}
                  transition={{
                    duration: 0.7,
                    delay: Math.min(0.15 + idx * 0.09, 0.85),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex gap-3 text-sm leading-relaxed text-foreground/85"
                >
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{p}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

const heroRotatingSkills = [
  { t: "Power BI", s: "Dashboards" },
  { t: "PostgreSQL", s: "SQL & Queries" },
  { t: "Power Query", s: "ETL & Modeling" },
  { t: "MIS Reports", s: "Impact Analytics" },
  { t: "Dashboard Making", s: "Interactive BI" },
  { t: "Data Cleaning", s: "Data Validation" },
  { t: "Data Analytics", s: "Python & Excel" },
] as const;

export default function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const mx = useMotionValue(-500);
  const my = useMotionValue(-500);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroP } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(heroP, [0, 1], [0, 100]);
  const photoY = useTransform(heroP, [0, 1], [0, -50]);

  const words = profile.name.split(" ");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [projectImages, setProjectImages] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const p of projects) {
      try {
        const saved = window.localStorage.getItem(getProjectImageStorageKey(p.id));
        if (saved) initial[p.id] = saved;
      } catch {
        // Ignore storage errors cleanly
      }
    }
    return initial;
  });
  const [projectExcelFiles, setProjectExcelFiles] = useState<Record<string, StoredExcelFile>>({});
  const [projectVideoFiles, setProjectVideoFiles] = useState<Record<string, StoredVideoFile>>({});
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [flippedCertId, setFlippedCertId] = useState<string | null>(null);
  const [selectedEdu, setSelectedEdu] = useState<EducationItem | null>(null);
  const [heroSkillIndex, setHeroSkillIndex] = useState(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const activeHeroSkill = heroRotatingSkills[heroSkillIndex];

  useEffect(() => {
    loadAllProjectExcelFiles().then(setProjectExcelFiles);
    loadAllProjectVideoFiles().then(setProjectVideoFiles);
  }, []);

  const handleUploadProjectImage = (projectId: string, dataUrl: string) => {
    setProjectImages((prev) => ({ ...prev, [projectId]: dataUrl }));
    try {
      window.localStorage.setItem(getProjectImageStorageKey(projectId), dataUrl);
    } catch {
      // Ignore storage quota errors cleanly
    }
  };

  const handleUploadProjectExcel = async (projectId: string, file: File) => {
    try {
      const data = await file.arrayBuffer();
      const sheets = parseExcelArrayBuffer(data);
      const record: StoredExcelFile = {
        projectId,
        name: file.name,
        size: file.size,
        mimeType: file.type,
        data,
        sheets,
      };
      await saveProjectExcelFile(record);
      setProjectExcelFiles((prev) => ({ ...prev, [projectId]: record }));
    } catch {
      // Ignore storage errors cleanly
    }
  };

  const handleRemoveProjectExcel = async (projectId: string) => {
    await removeProjectExcelFile(projectId);
    setProjectExcelFiles((prev) => {
      const next = { ...prev };
      delete next[projectId];
      return next;
    });
  };

  const handleUploadProjectVideo = async (projectId: string, file: File) => {
    try {
      const data = await file.arrayBuffer();
      const record: StoredVideoFile = {
        projectId,
        name: file.name,
        size: file.size,
        mimeType: file.type,
        data,
      };
      await saveProjectVideoFile(record);
      setProjectVideoFiles((prev) => ({ ...prev, [projectId]: record }));
    } catch {
      // Ignore storage errors cleanly
    }
  };

  const handleRemoveProjectVideo = async (projectId: string) => {
    await removeProjectVideoFile(projectId);
    setProjectVideoFiles((prev) => {
      const next = { ...prev };
      delete next[projectId];
      return next;
    });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <div
      id="top"
      className="relative min-h-screen overflow-x-hidden bg-background text-foreground"
      onMouseMove={(e) => {
        mx.set(e.clientX - 250);
        my.set(e.clientY - 250);
      }}
    >
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-brand"
      />
      <motion.div
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed top-0 left-0 z-0 size-[500px] rounded-full bg-sky/45 blur-3xl"
      />

      {/* Top Navigation Bar — 3-Zone Contract */}
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-8 rounded-2xl bg-navy px-5 py-3 text-navy-foreground shadow-soft">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0"
          >
            Vishal Kumar
          </a>

          <div className="hidden items-center gap-6 lg:flex">
            {nav.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="text-sm font-medium text-navy-foreground/80 transition-colors hover:text-navy-foreground whitespace-nowrap shrink-0"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contact"
              className="rounded-xl bg-sky px-4 py-2 text-sm font-semibold text-navy transition-transform hover:scale-[1.03] whitespace-nowrap shrink-0"
            >
              Hire me
            </a>
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="grid size-9 place-items-center rounded-xl text-navy-foreground/85 hover:bg-navy-foreground/10 lg:hidden"
            >
              {mobileNavOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileNavOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mx-auto mt-2 max-w-6xl rounded-2xl border border-border bg-card p-3 shadow-soft lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {nav.map(([id, label]) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() => setMobileNavOpen(false)}
                    className="rounded-xl px-4 py-2.5 text-sm font-medium text-navy hover:bg-muted"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section ref={heroRef} className="relative overflow-hidden bg-gradient-sky pb-12">
          <div className="relative mx-auto grid min-h-[84vh] max-w-7xl items-center gap-12 px-6 pt-32 pb-12 lg:grid-cols-[1.15fr_1fr]">
            <motion.div style={{ y: textY }}>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-mono text-xs font-medium text-primary"
              >
                MIS & Impact Reporting · NGO & Foundation Sector · {profile.location}
              </motion.p>

              <h1 className="mt-5 font-display text-6xl font-bold leading-[0.96] tracking-tighter text-navy md:text-8xl">
                {words.map((w, i) => (
                  <span key={w} className="block overflow-hidden pb-1.5">
                    <motion.span
                      className={`block ${i === 1 ? "text-gradient" : ""}`}
                      initial={{ y: "110%", rotate: 3 }}
                      animate={{ y: 0, rotate: 0 }}
                      transition={{ delay: 0.08 + i * 0.14, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42 }}
                className="mt-5 font-display text-2xl font-semibold text-navy"
              >
                {profile.role} <span className="text-primary">{profile.secondaryRole}</span>
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
                className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground"
              >
                {profile.summary}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.68 }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-navy-foreground shadow-soft transition-transform hover:scale-[1.03] whitespace-nowrap shrink-0"
                >
                  View my work
                  <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
                </a>

                <div className="flex items-center gap-3">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                    className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl shadow-soft transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <img
                      src="/assets/aistudio/linkedin_7dcbc614.png"
                      alt="LinkedIn"
                      className="h-full w-full object-cover"
                    />
                  </a>

                  <a
                    href={profile.github ?? "#projects"}
                    target={profile.github ? "_blank" : undefined}
                    rel={profile.github ? "noopener noreferrer" : undefined}
                    aria-label="GitHub"
                    title="GitHub"
                    className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl shadow-soft transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <img
                      src="/assets/aistudio/vecteezy_github-logo-black-and-white-minimalist-flat-icon_79879410_4186dd1e.png"
                      alt="GitHub"
                      className="h-full w-full scale-[1.22] object-cover"
                    />
                  </a>

                  <a
                    href={profile.credly ?? "#certifications"}
                    target={profile.credly ? "_blank" : undefined}
                    rel={profile.credly ? "noopener noreferrer" : undefined}
                    aria-label="Credly"
                    title="Credly"
                    className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-full shadow-soft transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <img
                      src="/assets/aistudio/credly_480682bb.png"
                      alt="Credly"
                      className="h-full w-full object-cover"
                    />
                  </a>

                  <a
                    href={profile.cv ?? "#about"}
                    target={profile.cv ? "_blank" : undefined}
                    rel={profile.cv ? "noopener noreferrer" : undefined}
                    aria-label="My CV"
                    title="My CV (Resume PDF)"
                    className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl border border-border/60 bg-white p-0.5 shadow-soft transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <img
                      src="/assets/aistudio/My_CV_Resume_Briefcase_Icon_7cb131b0.png"
                      alt="My CV"
                      className="h-full w-full object-contain"
                    />
                  </a>
                </div>
              </motion.div>
            </motion.div>

            <motion.div style={{ y: photoY }} className="relative mx-auto w-full max-w-md">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2rem] border-2 border-dashed border-primary/35"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{
                  scale: 1.03,
                  transition: { duration: 0.3, delay: 0, ease: [0.22, 1, 0.36, 1] },
                }}
                transition={{ delay: 0.18, duration: 0.9, type: "spring", bounce: 0.3 }}
                className="relative aspect-square overflow-hidden rounded-3xl border-2 border-neutral-950 bg-white shadow-soft"
              >
                <PortraitShowcase
                  onPortraitChange={() =>
                    setHeroSkillIndex((prev) => (prev + 1) % heroRotatingSkills.length)
                  }
                />
              </motion.div>

              {/* Dynamic Rotating Skill Badge — Syncs with Hero Photo Switch */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                transition={{
                  opacity: { delay: 0.9 },
                  scale: { delay: 0.9, type: "spring" },
                  y: { delay: 0.9, duration: 3.6, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute -left-4 top-10 z-20 min-w-[162px] overflow-hidden rounded-2xl border border-border/70 bg-card px-4 py-2.5 shadow-soft sm:-left-8"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeHeroSkill.t}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="font-display text-lg font-bold whitespace-nowrap text-primary">
                      {activeHeroSkill.t}
                    </p>
                    <p className="text-xs whitespace-nowrap text-muted-foreground">
                      {activeHeroSkill.s}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {[
                { t: "3+ yrs", s: "Experience", c: "-right-3 sm:-right-6 top-1/2", d: 1.05 },
                { t: "11", s: "Certificates", c: "-left-2 sm:-left-4 bottom-8", d: 1.2 },
              ].map((b) => (
                <motion.div
                  key={b.t}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                  transition={{
                    opacity: { delay: b.d },
                    scale: { delay: b.d, type: "spring" },
                    y: { delay: b.d, duration: 3.6, repeat: Infinity, ease: "easeInOut" },
                  }}
                  className={`absolute z-20 ${b.c} rounded-2xl border border-border/70 bg-card px-4 py-2.5 shadow-soft`}
                >
                  <p className="font-display text-lg font-bold tabular-nums text-primary">{b.t}</p>
                  <p className="text-xs text-muted-foreground">{b.s}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Skills Conveyor — Contained within Hero Width */}
          <div className="mx-auto max-w-7xl px-6">
            <div className="overflow-hidden rounded-2xl border border-border/80 bg-card/75 px-3 py-3 shadow-soft backdrop-blur-md">
              <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
                <div className="animate-marquee flex w-max items-center gap-3">
                  {[...skills, ...skills].map((s, i) => (
                    <div
                      key={`${s}-${i}`}
                      className="flex shrink-0 items-center justify-center rounded-xl border border-border bg-white px-4 py-2 shadow-xs transition-colors hover:border-primary/60"
                    >
                      <span className="font-display text-sm font-semibold tracking-tight text-navy whitespace-nowrap">
                        {s}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 01 — About */}
        <section id="about" className="mx-auto max-w-7xl px-6 py-24">
          <Heading kicker="01 — About" title="Data with purpose." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                  <p className="font-display text-5xl font-bold text-gradient">
                    <Counter to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <SkillOrbitShowcase items={skillBars} />
        </section>

        {/* 02 — Projects */}
        <ProjectsSection
          selectedProjectId={selectedProject?.id ?? null}
          projectImages={projectImages}
          projectVideoIds={Object.fromEntries(
            Object.keys(projectVideoFiles).map((id) => [id, true])
          )}
          onSelectProject={setSelectedProject}
        />

        {/* 03 — Experience */}
        <ExperienceSection />

        {/* 04 — Certifications (Cropped Real Certificate Photos + Google Drive Verify Links) */}
        <section id="certifications" className="overflow-hidden bg-gradient-sky py-24">
          <div className="mx-auto max-w-7xl px-6">
            <Heading kicker="04 — Proof" title="Certifications" />
          </div>
          <Reveal>
            <Coverflow
              label="Certificates"
              items={certifications.filter((c) => Boolean(c.image))}
              getKey={(c) => c.credentialId}
              interval={2000}
              height="h-[360px] sm:h-[495px]"
              cardClass="w-[84vw] max-w-[560px]"
              externalPaused={flippedCertId !== null}
              render={(c, active) => (
                <FlipCertificateCard
                  cert={c}
                  active={active}
                  flipped={flippedCertId === c.credentialId}
                  onToggleFlip={() =>
                    setFlippedCertId((prev) =>
                      prev === c.credentialId ? null : c.credentialId
                    )
                  }
                  onResetFlip={() =>
                    setFlippedCertId((prev) => (prev === c.credentialId ? null : prev))
                  }
                  onZoom={setSelectedCert}
                />
              )}
            />
          </Reveal>

          <div className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-x-6 gap-y-3 px-6 text-sm text-navy">
            {certifications
              .filter((c) => !c.image)
              .map((c) => (
                <div key={c.credentialId} className="inline-flex items-center gap-2">
                  <Award className="size-4 shrink-0 text-primary" />
                  <span className="font-medium">{c.title}</span>
                  <span className="text-muted-foreground">· {c.issuer}</span>
                </div>
              ))}
          </div>
        </section>

        {/* 05 — Education */}
        <section id="education" className="overflow-hidden py-24">
          <div className="mx-auto max-w-7xl px-6">
            <Heading kicker="05 — Learning" title="Education" />
          </div>
          <Coverflow
            label="Education"
            items={education}
            getKey={(e) => e.degree}
            interval={5000}
            height="h-[340px]"
            cardClass="w-[74vw] max-w-[360px]"
            externalPaused={selectedEdu !== null}
            onActiveClick={(e) => setSelectedEdu(e)}
            render={(e, active) => (
              <div
                className={`flex h-full flex-col justify-between rounded-3xl border-2 p-7 transition-all duration-300 ${
                  active
                    ? "border-neutral-950 bg-navy text-navy-foreground shadow-soft ring-4 ring-neutral-900/20"
                    : "border-neutral-900/70 bg-card text-navy"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <GraduationCap
                      className={`size-9 ${active ? "text-accent" : "text-primary"}`}
                    />
                    {active && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-sky-deep">
                        <Maximize2 className="size-3" />
                        <span>Marksheet</span>
                      </span>
                    )}
                  </div>
                  <p className="mt-5 font-mono text-xs font-medium text-accent">{e.year}</p>
                  <h3 className="mt-1 font-display text-xl font-bold leading-snug">{e.degree}</h3>
                  <p className="mt-1 text-sm opacity-75">{e.school}</p>
                  <p className="mt-3 text-xs opacity-70">{e.focus}</p>
                </div>
                <p className="mt-4 font-display text-3xl font-bold tabular-nums text-gradient">
                  {e.score}
                </p>
              </div>
            )}
          />
        </section>

        {/* 06 — Contact */}
        <section id="contact" className="px-6 py-24">
          <Reveal className="mx-auto max-w-5xl rounded-[2.5rem] bg-gradient-brand p-1 shadow-soft">
            <div className="rounded-[2.3rem] bg-background p-8 text-center md:p-16">
              <p className="font-mono text-sm font-medium text-primary">06 — Let's talk</p>
              <h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl font-bold text-balance md:text-6xl">
                Let's turn your data <span className="text-gradient">into decisions.</span>
              </h2>

              <div className="mt-10 grid gap-4 text-left sm:grid-cols-2">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/60">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex min-w-0 items-center gap-3 text-sm font-medium text-navy hover:text-primary"
                  >
                    <Mail className="size-5 shrink-0 text-primary" />
                    <span className="truncate">{profile.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-muted px-2.5 py-1.5 text-xs font-medium text-navy transition-colors hover:bg-sky"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="size-3.5 text-emerald-700" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={`tel:${profile.phone.replace(/-/g, "")}`}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-sm font-medium text-navy transition-colors hover:border-primary/60 hover:text-primary"
                >
                  <Phone className="size-5 shrink-0 text-primary" />
                  <span className="min-w-0 truncate tabular-nums">{profile.phone}</span>
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4 text-sm font-medium text-navy transition-colors hover:border-primary/60 hover:text-primary"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Linkedin className="size-5 shrink-0 text-primary" />
                    <span className="truncate">LinkedIn</span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
                </a>

                <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-sm font-medium text-navy">
                  <MapPin className="size-5 shrink-0 text-primary" />
                  <span className="min-w-0 truncate">{profile.location}</span>
                </div>
              </div>
            </div>
          </Reveal>

          <footer className="mt-12 text-center font-mono text-xs text-muted-foreground">
            © 2026 {profile.name} · Data Analyst & AI Trainer
          </footer>
        </section>
      </main>

      <ProjectLightbox
        project={selectedProject}
        customImage={selectedProject ? projectImages[selectedProject.id] ?? null : null}
        excelFile={selectedProject ? projectExcelFiles[selectedProject.id] ?? null : null}
        videoFile={selectedProject ? projectVideoFiles[selectedProject.id] ?? null : null}
        onUploadImage={handleUploadProjectImage}
        onUploadExcel={handleUploadProjectExcel}
        onRemoveExcel={handleRemoveProjectExcel}
        onUploadVideo={handleUploadProjectVideo}
        onRemoveVideo={handleRemoveProjectVideo}
        onClose={() => setSelectedProject(null)}
      />
      <CertificateLightbox cert={selectedCert} onClose={() => setSelectedCert(null)} />
      <MarksheetLightbox edu={selectedEdu} onClose={() => setSelectedEdu(null)} />
    </div>
  );
}

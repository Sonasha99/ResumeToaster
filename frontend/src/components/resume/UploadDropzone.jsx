import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { motion } from "framer-motion";
import { UploadCloud, FileText, X, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useUploadResume } from "@/hooks/useResumes";

const MAX_BYTES = 5 * 1024 * 1024;

function formatBytes(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

export function UploadDropzone({ onUploaded, compact = false }) {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [err, setErr] = useState("");
  const upload = useUploadResume();

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    accept: { "application/pdf": [".pdf"] },
    maxFiles: 1,
    maxSize: MAX_BYTES,
    multiple: false,
    onDropAccepted: (files) => {
      setErr("");
      setFile(files[0]);
      if (!title) setTitle(files[0].name.replace(/\.pdf$/i, ""));
    },
    onDropRejected: (rejections) => {
      const reason = rejections?.[0]?.errors?.[0]?.message || "File rejected";
      setErr(reason);
    },
  });

  async function submit() {
    if (!file) return;
    setErr("");
    try {
      const data = await upload.mutateAsync({ file, title });
      setFile(null);
      setTitle("");
      onUploaded?.(data.resume);
    } catch (e) {
      setErr(e.message || "Upload failed");
    }
  }

  function reset() {
    setFile(null);
    setTitle("");
    setErr("");
  }

  return (
    <div className="space-y-3.5">
      {!file && (
        <div className="relative p-[1.5px] rounded-3xl overflow-hidden bg-gradient-to-r from-[var(--border)] via-[var(--accent)]/30 to-[var(--border)] hover:from-[var(--accent)]/40 hover:to-[var(--accent)]/40 transition-all duration-300 shadow-sm hover:shadow-md">
          <div
            {...getRootProps()}
            className={cn(
              "rounded-[22px] border border-transparent cursor-pointer transition-all duration-200 outline-none backdrop-blur-md",
              compact ? "p-6" : "p-10",
              isDragActive
                ? "bg-[var(--accent-soft)]"
                : "bg-[var(--surface)]/70 hover:bg-[var(--surface)]/90",
              isDragReject && "bg-[#F8E3E0]"
            )}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center text-center">
              <motion.div
                animate={isDragActive ? { y: -4 } : { y: 0 }}
                className={cn(
                  "rounded-2xl flex items-center justify-center mb-3.5 transition-colors duration-200",
                  compact ? "h-10 w-10" : "h-14 w-14",
                  isDragActive
                    ? "bg-[var(--accent)] text-[var(--surface)]"
                    : "bg-[var(--accent-soft)] text-[var(--accent)]"
                )}
              >
                <UploadCloud size={compact ? 20 : 26} />
              </motion.div>
              <div className={cn("font-display font-bold tracking-tight text-[var(--ink)]", compact ? "text-sm" : "text-base")}>
                {isDragActive ? "Drop it here" : "Drop your resume PDF"}
              </div>
              <div className="text-xs text-[var(--ink-muted)] mt-1.5">
                or click to browse · max 5 MB · PDF only
              </div>
            </div>
          </div>
        </div>
      )}

      {file && (
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)]/70 backdrop-blur-md p-4 flex items-center gap-3 shadow-sm">
          <div className="h-10 w-10 rounded-xl bg-[var(--accent-soft)] flex items-center justify-center text-[var(--accent)] shrink-0">
            <FileText size={18} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-[var(--ink)] truncate">{file.name}</div>
            <div className="text-xs text-[var(--ink-muted)] mt-0.5">{formatBytes(file.size)}</div>
          </div>
          <button
            onClick={reset}
            className="h-8 w-8 rounded-full hover:bg-[var(--surface-2)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
            disabled={upload.isPending}
          >
            <X size={14} />
          </button>
        </div>
      )}

      {file && (
        <div className="space-y-3.5">
          <Input
            placeholder="Resume title (optional)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={upload.isPending}
            className="rounded-full px-5 h-11 bg-[var(--surface)]/50 focus:bg-[var(--surface)] border-[var(--border)] text-[var(--ink)]"
          />

          {upload.isPending && (
            <div className="space-y-2 py-1 px-1">
              <div className="flex justify-between text-xs text-[var(--ink-muted)] font-medium">
                <span className="flex items-center gap-1.5">
                  <Loader2 size={12} className="animate-spin text-[var(--accent)]" />
                  Analyzing elements & scoring resume…
                </span>
                <span className="font-semibold tabular">Parsing</span>
              </div>
              <div className="w-full bg-[var(--surface-2)] rounded-full h-2 overflow-hidden relative">
                <motion.div
                  className="bg-gradient-to-r from-[var(--accent)] to-[var(--accent-strong)] h-full rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: ["0%", "30%", "72%", "96%"] }}
                  transition={{ duration: 7, ease: "easeOut" }}
                />
              </div>
            </div>
          )}

          <Button
            onClick={submit}
            variant="accent"
            size="lg"
            disabled={upload.isPending}
            className="w-full h-11 rounded-full font-semibold shadow-sm hover:scale-[1.01] active:scale-[0.99] transition-all"
          >
            {upload.isPending ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Parsing…
              </>
            ) : (
              "Upload & parse"
            )}
          </Button>
        </div>
      )}

      {err && (
        <div className="text-xs font-medium text-[var(--danger)] bg-[#F8E3E0] rounded-2xl px-4 py-2.5 border border-[var(--danger)]/15">
          {err}
        </div>
      )}
    </div>
  );
}

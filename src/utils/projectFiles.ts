import * as XLSX from "xlsx";

export interface ParsedExcelSheet {
  name: string;
  headers: string[];
  rows: string[][];
  totalRows: number;
}

export interface StoredExcelFile {
  projectId: string;
  name: string;
  size: number;
  mimeType: string;
  data: ArrayBuffer;
  sheets?: ParsedExcelSheet[];
}

export interface StoredVideoFile {
  projectId: string;
  name: string;
  size: number;
  mimeType: string;
  data: ArrayBuffer;
}

const DB_NAME = "vishal_portfolio_files_v1";
const STORE_NAME = "excel_files";
const VIDEO_STORE_NAME = "video_files";
const MAX_PREVIEW_ROWS = 1000;

function getSheetSortRank(name: string): number {
  const lower = name.trim().toLowerCase();
  const isDashboardOrChart = /dashboard|chart|visual/.test(lower);
  const isPivot = /pivot|\bpt\b/.test(lower);
  const isData = /data|raw|orders|food|delivery|sales|dataset|records|source|sheet1|master/.test(
    lower
  );

  if (isData && !isDashboardOrChart && !isPivot) return 0;
  if (!isDashboardOrChart && !isPivot) return 1;
  if (isPivot && !isDashboardOrChart) return 2;
  return 3;
}

export function sortPreviewSheets(sheets: ParsedExcelSheet[]): ParsedExcelSheet[] {
  return sheets
    .map((sheet, originalIndex) => ({
      sheet,
      originalIndex,
      rank: getSheetSortRank(sheet.name),
    }))
    .sort((a, b) => a.rank - b.rank || a.originalIndex - b.originalIndex)
    .map((entry) => entry.sheet);
}

export function parseExcelArrayBuffer(data: ArrayBuffer): ParsedExcelSheet[] {
  try {
    const workbook = XLSX.read(data, { type: "array" });
    const parsed = workbook.SheetNames.map((sheetName) => {
      const sheet = workbook.Sheets[sheetName];
      const raw = XLSX.utils.sheet_to_json<unknown[]>(sheet, {
        header: 1,
        defval: "",
        raw: false,
      });

      const nonEmpty = raw.filter(
        (row) => Array.isArray(row) && row.some((cell) => String(cell ?? "").trim() !== "")
      );

      if (nonEmpty.length === 0) {
        return { name: sheetName, headers: [], rows: [], totalRows: 0 };
      }

      const maxCols = nonEmpty.reduce((max, r) => Math.max(max, r.length), 0);
      const firstRow = nonEmpty[0];
      const headers = Array.from({ length: maxCols }, (_, idx) => {
        const val = String(firstRow[idx] ?? "").trim();
        return val || `Column ${idx + 1}`;
      });

      const bodyRows = nonEmpty.slice(1);
      const rows = bodyRows.slice(0, MAX_PREVIEW_ROWS).map((row) =>
        Array.from({ length: maxCols }, (_, idx) => String(row[idx] ?? ""))
      );

      return {
        name: sheetName,
        headers,
        rows,
        totalRows: bodyRows.length,
      };
    });
    return sortPreviewSheets(parsed);
  } catch {
    return [];
  }
}

function openFilesDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = indexedDB.open(DB_NAME, 2);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "projectId" });
      }
      if (!db.objectStoreNames.contains(VIDEO_STORE_NAME)) {
        db.createObjectStore(VIDEO_STORE_NAME, { keyPath: "projectId" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("Failed to open IndexedDB"));
  });
}

export async function saveProjectExcelFile(file: StoredExcelFile): Promise<void> {
  const db = await openFilesDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put(file);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("Failed to save Excel file"));
  });
}

export async function loadAllProjectExcelFiles(): Promise<Record<string, StoredExcelFile>> {
  try {
    const db = await openFilesDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => {
        const result: Record<string, StoredExcelFile> = {};
        for (const item of (req.result as StoredExcelFile[]) ?? []) {
          if (item?.projectId) {
            const sheets =
              item.data && item.data.byteLength > 0
                ? parseExcelArrayBuffer(item.data)
                : sortPreviewSheets(item.sheets ?? []);
            result[item.projectId] = {
              ...item,
              sheets,
            };
          }
        }
        resolve(result);
      };
      req.onerror = () => reject(req.error ?? new Error("Failed to read Excel files"));
    });
  } catch {
    return {};
  }
}

export async function removeProjectExcelFile(projectId: string): Promise<void> {
  try {
    const db = await openFilesDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).delete(projectId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error("Failed to delete Excel file"));
    });
  } catch {
    // Ignore storage cleanup errors
  }
}

export async function saveProjectVideoFile(file: StoredVideoFile): Promise<void> {
  const db = await openFilesDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(VIDEO_STORE_NAME, "readwrite");
    tx.objectStore(VIDEO_STORE_NAME).put(file);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("Failed to save video file"));
  });
}

export async function loadAllProjectVideoFiles(): Promise<Record<string, StoredVideoFile>> {
  try {
    const db = await openFilesDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(VIDEO_STORE_NAME, "readonly");
      const req = tx.objectStore(VIDEO_STORE_NAME).getAll();
      req.onsuccess = () => {
        const result: Record<string, StoredVideoFile> = {};
        for (const item of (req.result as StoredVideoFile[]) ?? []) {
          if (item?.projectId) {
            result[item.projectId] = item;
          }
        }
        resolve(result);
      };
      req.onerror = () => reject(req.error ?? new Error("Failed to read video files"));
    });
  } catch {
    return {};
  }
}

export async function removeProjectVideoFile(projectId: string): Promise<void> {
  try {
    const db = await openFilesDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(VIDEO_STORE_NAME, "readwrite");
      tx.objectStore(VIDEO_STORE_NAME).delete(projectId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error("Failed to delete video file"));
    });
  } catch {
    // Ignore storage cleanup errors
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function downloadStoredExcelFile(file: StoredExcelFile): void {
  const blob = new Blob([file.data], {
    type:
      file.mimeType ||
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = file.name;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

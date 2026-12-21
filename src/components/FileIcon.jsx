import { File, FileText, Image, Music, Video } from "lucide-react";
import { fileKind } from "../utils/format";

const ICONS = { image: Image, video: Video, audio: Music, pdf: FileText, other: File };

export default function FileIcon({ kind, type, className = "h-5 w-5" }) {
  const Icon = ICONS[kind ?? fileKind(type)] ?? File;
  return <Icon className={className} aria-hidden="true" />;
}

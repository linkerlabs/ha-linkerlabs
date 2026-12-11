/**
 * Material Design Icons (Home Assistant's own icon set) exposed as small
 * components. Names mirror the previous lucide imports so call sites stay
 * unchanged; only the paths each module actually imports are bundled.
 */
import * as React from "react";
import {
  mdiAirConditioner,
  mdiAlertCircleOutline,
  mdiAlertOctagonOutline,
  mdiAlertOutline,
  mdiArrowCollapse,
  mdiArrowDown,
  mdiArrowExpand,
  mdiArrowUpBoldCircleOutline,
  mdiBugOutline,
  mdiCableData,
  mdiCalendarOutline,
  mdiCancel,
  mdiCheck,
  mdiCheckCircleOutline,
  mdiChevronDown,
  mdiChevronRight,
  mdiChevronUp,
  mdiChip,
  mdiCircleOutline,
  mdiClockOutline,
  mdiClose,
  mdiCloudUploadOutline,
  mdiCogOutline,
  mdiConsole,
  mdiContentCopy,
  mdiContentSaveOutline,
  mdiCreation,
  mdiDotsVertical,
  mdiDownload,
  mdiFileUploadOutline,
  mdiFlashOutline,
  mdiHarddisk,
  mdiHistory,
  mdiInformationOutline,
  mdiLayersOutline,
  mdiLoading,
  mdiLockOpenVariantOutline,
  mdiLockOutline,
  mdiMagnify,
  mdiOpenInNew,
  mdiPause,
  mdiPlay,
  mdiPlus,
  mdiPulse,
  mdiRadioTower,
  mdiRefresh,
  mdiRestart,
  mdiRotateRight,
  mdiPencilOutline,
  mdiSend,
  mdiShieldAlertOutline,
  mdiShieldCheckOutline,
  mdiSourceBranch,
  mdiSwapHorizontal,
  mdiTextBoxOutline,
  mdiTrashCanOutline,
  mdiTune,
  mdiUndoVariant,
  mdiWifi,
  mdiWifiOff,
  mdiWrap,
} from "@mdi/js";

export interface IconProps extends React.SVGAttributes<SVGSVGElement> {
  className?: string;
  title?: string;
}

export type IconComponent = React.FC<IconProps>;

function createIcon(path: string, name: string): IconComponent {
  const Icon: IconComponent = ({ className, title, ...rest }) => (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="currentColor"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      className={className}
      {...rest}
    >
      {title && <title>{title}</title>}
      <path d={path} />
    </svg>
  );
  Icon.displayName = name;
  return Icon;
}

export const Activity = createIcon(mdiPulse, "Activity");
export const AirConditioner = createIcon(mdiAirConditioner, "AirConditioner");
export const AlertCircle = createIcon(mdiAlertCircleOutline, "AlertCircle");
export const AlertOctagon = createIcon(mdiAlertOctagonOutline, "AlertOctagon");
export const AlertTriangle = createIcon(mdiAlertOutline, "AlertTriangle");
export const ArrowDown = createIcon(mdiArrowDown, "ArrowDown");
export const ArrowUpCircle = createIcon(mdiArrowUpBoldCircleOutline, "ArrowUpCircle");
export const Ban = createIcon(mdiCancel, "Ban");
export const Bug = createIcon(mdiBugOutline, "Bug");
export const Cable = createIcon(mdiCableData, "Cable");
export const Calendar = createIcon(mdiCalendarOutline, "Calendar");
export const Check = createIcon(mdiCheck, "Check");
export const CheckCircle2 = createIcon(mdiCheckCircleOutline, "CheckCircle2");
export const ChevronDown = createIcon(mdiChevronDown, "ChevronDown");
export const ChevronRight = createIcon(mdiChevronRight, "ChevronRight");
export const ChevronUp = createIcon(mdiChevronUp, "ChevronUp");
export const Circle = createIcon(mdiCircleOutline, "Circle");
export const Clock = createIcon(mdiClockOutline, "Clock");
export const Copy = createIcon(mdiContentCopy, "Copy");
export const Cpu = createIcon(mdiChip, "Cpu");
export const Download = createIcon(mdiDownload, "Download");
export const FileText = createIcon(mdiTextBoxOutline, "FileText");
export const FileUp = createIcon(mdiFileUploadOutline, "FileUp");
export const GitBranch = createIcon(mdiSourceBranch, "GitBranch");
export const HardDrive = createIcon(mdiHarddisk, "HardDrive");
export const History = createIcon(mdiHistory, "History");
export const Info = createIcon(mdiInformationOutline, "Info");
export const Layers = createIcon(mdiLayersOutline, "Layers");
export const Loader2 = createIcon(mdiLoading, "Loader2");
export const Lock = createIcon(mdiLockOutline, "Lock");
export const LockOpen = createIcon(mdiLockOpenVariantOutline, "LockOpen");
export const Maximize2 = createIcon(mdiArrowExpand, "Maximize2");
export const Minimize2 = createIcon(mdiArrowCollapse, "Minimize2");
export const MoreVertical = createIcon(mdiDotsVertical, "MoreVertical");
export const ExternalLink = createIcon(mdiOpenInNew, "ExternalLink");
export const Pause = createIcon(mdiPause, "Pause");
export const Play = createIcon(mdiPlay, "Play");
export const Plus = createIcon(mdiPlus, "Plus");
export const Radio = createIcon(mdiRadioTower, "Radio");
export const RefreshCw = createIcon(mdiRefresh, "RefreshCw");
export const RotateCcw = createIcon(mdiRestart, "RotateCcw");
export const RotateCw = createIcon(mdiRotateRight, "RotateCw");
export const Save = createIcon(mdiContentSaveOutline, "Save");
export const Search = createIcon(mdiMagnify, "Search");
export const Send = createIcon(mdiSend, "Send");
export const Pencil = createIcon(mdiPencilOutline, "Pencil");
export const Settings = createIcon(mdiCogOutline, "Settings");
export const ShieldAlert = createIcon(mdiShieldAlertOutline, "ShieldAlert");
export const ShieldCheck = createIcon(mdiShieldCheckOutline, "ShieldCheck");
export const Sliders = createIcon(mdiTune, "Sliders");
export const Sparkles = createIcon(mdiCreation, "Sparkles");
export const SwapHorizontal = createIcon(mdiSwapHorizontal, "SwapHorizontal");
export const Terminal = createIcon(mdiConsole, "Terminal");
export const Trash2 = createIcon(mdiTrashCanOutline, "Trash2");
export const Undo = createIcon(mdiUndoVariant, "Undo");
export const UploadCloud = createIcon(mdiCloudUploadOutline, "UploadCloud");
export const Wifi = createIcon(mdiWifi, "Wifi");
export const WifiOff = createIcon(mdiWifiOff, "WifiOff");
export const WrapText = createIcon(mdiWrap, "WrapText");
export const X = createIcon(mdiClose, "X");
export const Zap = createIcon(mdiFlashOutline, "Zap");

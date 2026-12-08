// src/assets/index.ts

// ============================================================
// IMPORT ASSETS
// ============================================================

// Images & Design Textures
import banner from "./images/banner.png";
import darkBrickWall from "./design/dark-brick-wall.png";
import spotCursor from "./design/spot48.png";
import loadingImg from "./images/loading.png";
import errorImg from "./images/error.png";

// Social / UI SVGs
import angellistSvg from "./design/angellist.svg";
import facebookSvg from "./design/facebook.svg";
import githubSvg from "./design/github.svg";
import linkedinSvg from "./design/linkedin.svg";
import mediumSvg from "./design/medium.svg";
import twitterSvg from "./design/twitter.svg";
import instagramIcon from "./icons/instagram.svg";
import googleIcon from "./icons/google.svg";
import quoteIcon from "./icons/quote.svg";

// AtomicOS Brand Assets (mirrored from the AtomicOS mobile app)
import atomicosAppIcon from "./brand/atomicos-app-icon.png";
import atomicosMark from "./brand/atomicos-mark.png";
import atomMascotHero from "./brand/atom-mascot-hero.webp";
import atomAvatar from "./brand/atom-avatar.webp";
import atomMomentMeeting from "./brand/atom-moment-meeting.webp";
import atomMomentSummarize from "./brand/atom-moment-summarize.webp";
import atomMomentConnect from "./brand/atom-moment-connect.webp";
import atomMomentDecide from "./brand/atom-moment-decide.webp";

// Icons (Library components - Heroicons, Lucide, etc.)
import {
  MoonIcon,
  SunIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  XCircleIcon,
  HeartIcon,
  LanguageIcon,
  UserIcon,
  HomeIcon,
  ArrowPathIcon,
  MinusCircleIcon,
  PencilSquareIcon,
  TrashIcon,
  PlusIcon,
  Bars3Icon,
  BellIcon,
  ArrowRightStartOnRectangleIcon,
  CheckIcon,
  XMarkIcon,
  BellAlertIcon,
  ChatBubbleLeftRightIcon,
  CubeIcon,
  InboxStackIcon,
  KeyIcon,
  UserGroupIcon,
  ArchiveBoxIcon,
  DocumentDuplicateIcon,
  ChatBubbleBottomCenterTextIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ChevronUpDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  InformationCircleIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  EllipsisVerticalIcon,
  ArrowUpTrayIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  EyeSlashIcon,
  EnvelopeIcon,
  LockClosedIcon,
  SparklesIcon,
  DocumentTextIcon,
  BanknotesIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  ClockIcon,
  MicrophoneIcon,
  StopIcon,
  SpeakerWaveIcon,
  PlayIcon,
  PhotoIcon,
  TagIcon,
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
  ArrowTopRightOnSquareIcon,
  WifiIcon,
  SignalSlashIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline";

// Videos
import sampleVideo from "./videos/sample.mp4";

// Sounds
import noteSound from "./sounds/note.mp3";

// ============================================================
// IMAGE ASSETS (for Asset component)
// ============================================================

export const images = {
  banner: { src: banner, alt: "AtomicOS Banner", title: "AtomicOS Banner" },
  darkBrickWall: {
    src: darkBrickWall,
    alt: "Dark Brick Wall",
    title: "Dark Brick Wall Texture",
  },
  spotCursor: { src: spotCursor, alt: "Spot Cursor", title: "Laser Cursor" },
  loading: { src: loadingImg, alt: "Loading...", title: "Loading Media" },
  error: {
    src: errorImg,
    alt: "Failed to load image",
    title: "Image Load Failed",
  },
} as const;

// ============================================================
// BRAND ASSETS
// ============================================================

export const brand = {
  appIcon: {
    src: atomicosAppIcon,
    alt: "AtomicOS app icon",
    title: "AtomicOS",
  },
  mark: {
    src: atomicosMark,
    alt: "AtomicOS mark",
    title: "AtomicOS",
  },
  atomMascotHero: {
    src: atomMascotHero,
    alt: "Atom, your AtomicOS AI meeting and knowledge companion",
    title: "Atom",
  },
  atomAvatar: {
    src: atomAvatar,
    alt: "Atom companion avatar",
    title: "Atom",
  },
  atomMomentMeeting: {
    src: atomMomentMeeting,
    alt: "Atom capturing live meeting audio",
    title: "Meeting",
  },
  atomMomentSummarize: {
    src: atomMomentSummarize,
    alt: "Atom turning talks into clear notes",
    title: "Summarize",
  },
  atomMomentConnect: {
    src: atomMomentConnect,
    alt: "Atom linking ideas across notes",
    title: "Connect",
  },
  atomMomentDecide: {
    src: atomMomentDecide,
    alt: "Atom turning insights into action",
    title: "Decide",
  },
} as const;

// ============================================================
// ICON ASSETS (for Asset component)
// ============================================================

export const icons = {
  logo: { src: atomicosAppIcon, alt: "AtomicOS Logo", title: "AtomicOS" },
  instagram: { src: instagramIcon, alt: "Instagram icon", title: "Instagram" },
  google: { src: googleIcon, alt: "Google icon", title: "Google" },
  github: { src: githubSvg, alt: "GitHub", title: "GitHub" },
  linkedin: { src: linkedinSvg, alt: "LinkedIn", title: "LinkedIn" },
  angellist: { src: angellistSvg, alt: "AngelList", title: "AngelList" },
  medium: { src: mediumSvg, alt: "Medium", title: "Medium" },
  twitter: { src: twitterSvg, alt: "Twitter / X", title: "Twitter / X" },
  facebook: { src: facebookSvg, alt: "Facebook", title: "Facebook" },
  quote: { src: quoteIcon, alt: "Quote", title: "Quote" },
} as const;

// ============================================================
// VIDEO ASSETS (for Video component)
// ============================================================

export const videos = {
  sample: { src: sampleVideo, alt: "Sample video", title: "Sample Video" },
} as const;

// ============================================================
// SOUND ASSETS
// ============================================================

export const sounds = {
  note: { src: noteSound, alt: "Note sound", title: "Note" },
} as const;

// ============================================================
// ICON LIBRARY COMPONENTS (for direct use)
// ============================================================

export const iconsLib = {
  sun: SunIcon,
  moon: MoonIcon,
  check: CheckCircleIcon,
  warning: ExclamationCircleIcon,
  error: XCircleIcon,
  heart: HeartIcon,
  language: LanguageIcon,
  user: UserIcon,
  home: HomeIcon,
  arrowPath: ArrowPathIcon,
  minusCircle: MinusCircleIcon,
  pencilSquare: PencilSquareIcon,
  trash: TrashIcon,
  plus: PlusIcon,
  bell: BellIcon,
  logout: ArrowRightStartOnRectangleIcon,
  checkr: CheckIcon,
  bellAlert: BellAlertIcon,
  chatBubbleLeftRight: ChatBubbleLeftRightIcon,
  cube: CubeIcon,
  inboxStack: InboxStackIcon,
  key: KeyIcon,
  userGroup: UserGroupIcon,
  archiveBox: ArchiveBoxIcon,
  feedback: ChatBubbleBottomCenterTextIcon,
  chat: ChatBubbleLeftRightIcon,
  menu: Bars3Icon,
  close: XMarkIcon,
  chevronDown: ChevronDownIcon,
  chevronUp: ChevronUpIcon,
  chevronUpDown: ChevronUpDownIcon,
  chevronLeft: ChevronLeftIcon,
  chevronRight: ChevronRightIcon,
  arrowLeft: ArrowLeftIcon,
  arrowRight: ArrowRightIcon,
  info: InformationCircleIcon,
  search: MagnifyingGlassIcon,
  filter: FunnelIcon,
  moreVertical: EllipsisVerticalIcon,
  upload: ArrowUpTrayIcon,
  download: ArrowDownTrayIcon,
  eye: EyeIcon,
  eyeSlash: EyeSlashIcon,
  mail: EnvelopeIcon,
  lock: LockClosedIcon,
  sparkles: SparklesIcon,
  document: DocumentTextIcon,
  banknotes: BanknotesIcon,
  chartBar: ChartBarIcon,
  shieldCheck: ShieldCheckIcon,
  clock: ClockIcon,
  microphone: MicrophoneIcon,
  stop: StopIcon,
  speaker: SpeakerWaveIcon,
  play: PlayIcon,
  photo: PhotoIcon,
  tag: TagIcon,
  copy: DocumentDuplicateIcon,
  devicePhoneMobile: DevicePhoneMobileIcon,
  computerDesktop: ComputerDesktopIcon,
  externalLink: ArrowTopRightOnSquareIcon,
  wifi: WifiIcon,
  wifiOff: SignalSlashIcon,
  settings: Cog6ToothIcon,
} as const;

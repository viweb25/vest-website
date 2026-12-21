"use client";
import { Fragment, useId, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SPLIT_HERO_CSS, renderAnimatedLetters } from "@/components/animations/SplitScrollHeadline";
import {
  MessageSquare,
  Bot,
  Check,
  UserRound,
  Mail,
  ShieldCheck,
  Database,
  Bell,
  GitBranch,
  LayoutGrid,
  Settings,
  Play,
  ArrowUpRight,
  Cpu,
  Activity,
  Layers,
  Workflow,
  Monitor,
  Gauge,
  FileSpreadsheet,
  ChevronRight,
} from "lucide-react";

export type Side = "left" | "right" | "top" | "bottom";

export type IconName =
  | "message-square"
  | "bot"
  | "check"
  | "user-round"
  | "mail"
  | "shield-check"
  | "database"
  | "bell"
  | "cpu"
  | "activity"
  | "layers"
  | "workflow"
  | "monitor"
  | "gauge"
  | "file-spreadsheet";

export type ChapterStep = { title: string; body: string };

export type DiagramNode = {
  icon: IconName;
  label: string;
  caption: string;
  /** Position inside the canvas, in percent. */
  x: number;
  y: number;
  /** Which chapter step lifts this node. */
  step: number;
  color: string;
};

export type DiagramEdge = { from: number; to: number; out?: Side; in?: Side };

export type WorkflowDiagram = {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  note: string;
  gradient?: [string, string, string];
};

export type FinishedSite = {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
};

type ChapterBase = {
  name: string;
  tag: string;
  title: string[];
  description: string;
  color: string;
  steps: ChapterStep[];
  /** Status chip text on the illustrative panel. */
  status: string;
  panelLabel?: string;
  footerLabel?: string;
};

export type WorkflowChapter = ChapterBase & {
  kind: "workflow";
  diagram: WorkflowDiagram;
};

/** Database, code, then finished-site scenes. Without `finishedSite`, a neutral page mock is drawn. */
export type BuildChapter = ChapterBase & {
  kind: "build";
  footer: string;
  finishedSite?: FinishedSite;
  /** Custom panel markup; .build-scene children transition in sequence. */
  panel?: ReactNode;
};

export type Chapter = WorkflowChapter | BuildChapter;

/** Lines joined by line breaks; `emphasis` is the substring rendered in the accent color. */
export type EmphasisText = { lines: string[]; emphasis?: string };

export type ScrollExperienceContent = {
  ariaLabel: string;
  skip: { label: string; target: string };
  intro: {
    eyebrow?: string;
    title: EmphasisText;
    description: string[];
    cta: string;
  };
  chapters: Chapter[];
  finale: {
    eyebrow: string;
    title: EmphasisText;
    cta: { label: string; href: string };
  };
  navLabel: string;
  footer: { disclaimer: string; scrollHint: string };
};

export type ScrollExperienceMotion = {
  /** Scroll distance per chapter, in viewport heights. Default 1.35. */
  viewportsPerChapter?: number;
  /** Cap on the scroll distance per chapter in px, so tall screens need no extra wheel turns. Default 1350. */
  maxChapterScroll?: number;
  /** Scroll smoothing in seconds. Default 0.65; clamped to zero or above. */
  scrub?: number;
};

const heroStyles = ".af-experience{--af-default-background:Canvas;--af-default-foreground:CanvasText;--af-default-muted:color-mix(in srgb,CanvasText 72%,Canvas);--af-default-card:Canvas;--af-default-accent:Highlight;--af-default-action:CanvasText;--af-default-action-ink:Canvas;--af-default-border:color-mix(in srgb,CanvasText 30%,Canvas);--af-background:var(--color-background,var(--af-default-background));--af-foreground:var(--color-foreground,var(--af-default-foreground));--af-muted:color-mix(in srgb,var(--color-muted-foreground,var(--af-default-muted)) 70%,var(--af-foreground));--af-border:var(--color-border,var(--af-default-border));--af-panel:var(--workflow-panel-background,var(--color-card,var(--af-default-card)));--af-panel-ink:var(--workflow-panel-foreground,var(--color-card-foreground,var(--af-foreground)));--af-panel-muted:var(--workflow-panel-muted,color-mix(in srgb,var(--color-muted-foreground,var(--af-default-muted)) 70%,var(--af-panel-ink)));--af-canvas:var(--workflow-canvas-background,color-mix(in srgb,var(--af-panel) 95%,var(--mint)));--af-depth:var(--workflow-shadow-color,var(--color-foreground,CanvasText));--af-signal:var(--workflow-signal-color,var(--color-chart-4,var(--mint)));--af-code-purple:var(--workflow-code-purple,var(--color-chart-2,var(--af-panel-ink)));--af-code-blue:var(--workflow-code-blue,var(--color-chart-1,var(--af-panel-ink)));--af-code-gold:var(--workflow-code-gold,var(--color-chart-3,var(--af-panel-ink)));color-scheme:light}:where(.dark,[data-theme=dark]) .af-experience,.af-experience.dark{color-scheme:dark}.af-experience .flow-panel{--af-border:var(--workflow-panel-border,var(--color-border,var(--af-default-border)))}.af-experience .chapter-nav button{min-height:44px}.af-experience .flow-copy li{opacity:.72;transition:opacity .25s ease}.af-experience .flow-copy .eyebrow{color:var(--mint)}.af-experience{width:100%;min-width:0;flex-shrink:0;font-family:var(--font-hero-body, var(--font-sans, ui-sans-serif, system-ui, sans-serif));color:var(--af-foreground);background:var(--af-background);font-synthesis:none;--mint: var(--color-hero-accent, var(--color-primary, var(--af-default-accent)))}.af-experience *{box-sizing:border-box}.af-experience a{color:inherit;text-decoration:none}.af-experience button:not(.btn-box){font:inherit;color:inherit;cursor:pointer;border:0}.af-experience .btn-box{cursor:pointer}.af-experience .btn-box svg{width:15px;height:15px;stroke-width:2}.af-experience button,.af-experience a{-webkit-tap-highlight-color:transparent}.af-experience button:focus-visible,.af-experience a:focus-visible{outline:2px solid var(--mint);outline-offset:6px}.af-experience svg{width:20px;height:20px;stroke-width:1.6}.af-experience .skip{position:fixed;top:-100px;left:20px;background:var(--af-foreground);color:var(--af-background);padding:15px;z-index:100}.af-experience .skip:focus{top:10px}.af-experience .viewport{height:100svh;min-height:540px;position:relative;overflow:hidden}.af-experience .ambient{position:absolute;inset:0;background:radial-gradient(ellipse at 77% 61%,color-mix(in srgb,var(--mint) 13%,transparent),transparent 55%),linear-gradient(135deg,color-mix(in srgb,var(--af-background) 95%,var(--mint)) 0%,var(--af-background) 60%);pointer-events:none}.af-experience .intro{position:absolute;left:6%;top:clamp(112px,20vh,200px);z-index:6;max-width:min(540px,42vw)}.af-experience .eyebrow{font-family:var(--font-hero-mono, var(--font-mono, ui-monospace, monospace));font-size:10px;font-weight:600;letter-spacing:2px;color:var(--af-muted);margin:0 0 18px;display:flex;align-items:center;gap:10px}.af-experience .eyebrow>span{width:6px;height:6px;background:var(--mint);border-radius:50%}.af-experience h1,.af-experience h2,.af-experience h3,.af-experience p{margin-top:0}.af-experience h1{font:600 clamp(40px,4.5vw,74px) / 1.04 var(--font-hero-display, var(--font-sans, ui-sans-serif, system-ui, sans-serif));letter-spacing:-2.5px;margin-bottom:20px}.af-experience h1 em{font-style:normal;color:var(--mint)}.af-experience p{line-height:1.6}.af-experience .intro-description{font-size:15px;color:var(--af-muted);margin-bottom:24px;max-width:46ch;text-wrap:pretty}.af-experience .primary{display:inline-flex;align-items:center;gap:28px;padding:14px 22px;border-radius:6px;background:var(--color-hero-action, var(--color-primary, var(--af-default-action)));color:var(--color-hero-action-ink, var(--color-primary-foreground, var(--af-default-action-ink)));font-size:13px;font-weight:600}.af-experience .primary:hover{background:var(--color-hero-action-hover, color-mix(in srgb,var(--color-primary, var(--af-default-action)) 85%,var(--af-background)))}.af-experience .primary span{font-size:18px}.af-experience .stage{position:absolute;left:71%;top:47%;width:800px;height:500px;transform:translate(-50%,-50%);perspective:1500px;z-index:3;pointer-events:none}.af-experience .service-chapter:nth-child(1) .stage{z-index:5}.af-experience .service-chapter:nth-child(2) .stage{z-index:4}.af-experience .service-chapter:nth-child(3) .stage{z-index:3}.af-experience .world{position:relative;width:100%;height:100%;transform-style:preserve-3d}.af-experience .flow-panel{position:absolute;left:50%;top:50%;width:800px;height:470px;background:var(--af-panel);border:1px solid var(--af-border);border-radius:15px;transform-style:preserve-3d;box-shadow:0 2px color-mix(in srgb,var(--af-panel-muted) 25%,transparent),0 9px 0 var(--af-depth),0 10px 0 var(--af-border),0 36px 70px rgba(11,35,64,0.16);--accent: var(--workflow-panel-accent, var(--color-primary, Highlight));--mint: var(--accent);color:var(--af-panel-ink)}.af-experience .panel-top{height:55px;border-bottom:1px solid var(--af-border);display:flex;align-items:center;padding:0 22px;gap:12px;background:linear-gradient(color-mix(in srgb,var(--af-panel) 90%,var(--mint)),var(--af-panel));border-radius:14px 14px 0 0}.af-experience .panel-top strong{font-size:13px;font-weight:600}.af-experience .panel-mark{color:var(--accent);display:flex}.af-experience .panel-status{margin-left:auto;font-size:10px;color:var(--af-panel-muted);background:color-mix(in srgb,var(--af-canvas) 70%,transparent);padding:6px 10px;border:1px solid var(--af-border);border-radius:5px}.af-experience .panel-status b{display:inline-block;width:5px;height:5px;background:var(--accent);border-radius:50%;margin-right:7px}.af-experience .panel-menu{font-size:25px;margin-left:12px}.af-experience .panel-body{height:370px;display:flex;transform-style:preserve-3d}.af-experience .rail{width:47px;flex-shrink:0;border-right:1px solid var(--af-border);padding:23px 14px;display:flex;flex-direction:column;gap:28px;color:var(--af-panel-muted);background:var(--af-panel)}.af-experience .rail svg{width:17px;height:17px}.af-experience .rail>svg:nth-child(2){color:var(--accent)}.af-experience .rail span{flex:1}.af-experience .panel-bottom{height:44px;display:flex;gap:16px;align-items:center;padding:0 18px;color:var(--af-panel-muted);font-size:9px;border-top:1px solid var(--af-border)}.af-experience .panel-bottom>span{display:flex;align-items:center;gap:6px}.af-experience .panel-bottom svg{width:13px;height:13px;color:var(--accent)}.af-experience .panel-bottom>span:nth-child(2){margin-left:auto}.af-experience .run-mark{border:1px solid var(--af-border);border-radius:4px;padding:5px}.af-experience .canvas{position:relative;flex:1;background-color:var(--af-canvas);background-image:radial-gradient(color-mix(in srgb,var(--af-panel-muted) 35%,transparent) 1px,transparent 1px);background-size:18px 18px;transform-style:preserve-3d}.af-experience .canvas-caption{display:flex;align-items:center;gap:8px;padding:20px 24px;font-size:9px;letter-spacing:1.3px;color:var(--af-panel-ink)}.af-experience .canvas-caption svg{width:13px;height:13px}.af-experience .connections{position:absolute;inset:0;width:100%;height:100%;overflow:visible;fill:none;stroke:var(--accent);stroke-width:1.6}.af-experience .connections .main-wire{stroke-width:2.4;stroke-linecap:round}.af-experience .connections .signal{stroke:var(--af-panel-ink);stroke-dasharray:6 140;stroke-width:2.8}.af-experience .nodes{position:absolute;inset:0;transform-style:preserve-3d}.af-experience .node{position:absolute;display:block;width:150px;height:91px;border:0;border-radius:9px;transform-style:preserve-3d}.af-experience .node-face{position:absolute;inset:0;border:1.5px solid var(--node-color);border-radius:9px;display:flex;align-items:center;justify-content:center;flex-direction:column;background:linear-gradient(145deg,color-mix(in srgb,var(--node-color) 16%,var(--af-panel)),var(--af-canvas));box-shadow:0 6px 0 var(--af-depth),0 0 18px color-mix(in srgb,var(--node-color) 14%,transparent);transform-style:preserve-3d}.af-experience .node-glow{position:absolute;inset:-1.5px;border-radius:inherit;box-shadow:0 18px 35px rgba(11,35,64,0.22),0 0 24px var(--af-border);opacity:0;pointer-events:none}.af-experience .node-icon{color:var(--node-color);margin-bottom:5px;filter:drop-shadow(0 0 7px color-mix(in srgb,var(--node-color) 35%,transparent))}.af-experience .node-icon svg{width:23px;height:23px}.af-experience .node strong{font-size:12px;font-weight:600;color:var(--af-panel-ink)}.af-experience .node small{font-size:7px;letter-spacing:1.5px;margin-top:5px;color:var(--af-panel-muted)}.af-experience .port{position:absolute;top:50%;width:7px;height:7px;background:var(--af-signal);border-radius:50%;box-shadow:0 0 9px color-mix(in srgb,var(--af-signal) 40%,transparent);z-index:2}.af-experience .port.left{left:-4px}.af-experience .port.right{right:-4px}.af-experience .port.top{top:-4px;left:calc(50% - 3.5px)}.af-experience .port.bottom{top:auto;bottom:-4px;left:50%;margin-left:-3.5px;transform:none}.af-experience .port[hidden]{display:none}.af-experience .diagram-note{position:absolute;bottom:8px;left:5%;margin:0;font-size:8px;letter-spacing:1.2px;color:var(--af-panel-ink)}.af-experience .development-panel{overflow:hidden}.af-experience .build-scenes{position:relative;height:370px;background:var(--af-canvas)}.af-experience .build-scene{position:absolute;inset:0;padding:24px 30px;background:var(--af-canvas);overflow:hidden}.af-experience .build-scene:not(:first-child){visibility:hidden}.af-experience .build-label{display:flex;justify-content:space-between;font-family:var(--font-hero-mono, var(--font-mono, ui-monospace, monospace));font-size:10px;letter-spacing:1.6px;color:var(--af-code-blue);margin-bottom:20px}.af-experience .build-label span{color:var(--af-panel-muted);font-size:9px;letter-spacing:.5px}.af-experience .data-scene h3{font-size:22px;font-weight:600;margin:0 0 18px;letter-spacing:-.5px}.af-experience .db-toolbar{padding:11px 16px;background:color-mix(in srgb,var(--af-panel) 90%,var(--mint));display:flex;justify-content:space-between;font-size:12px;border:1px solid var(--af-border)}.af-experience .db-toolbar span{color:var(--af-panel-muted);font-size:10px}.af-experience .data-scene table{width:100%;border-collapse:collapse;text-align:left;font:12px monospace}.af-experience .data-scene th,.af-experience .data-scene td{padding:11px 14px;border:1px solid var(--af-border)}.af-experience .data-scene th{color:var(--af-panel-muted);background:var(--af-panel)}.af-experience .data-scene th small{font-weight:400;color:var(--af-panel-muted);margin-left:8px}.af-experience .data-scene td b{font-size:10px;color:var(--af-code-blue);font-weight:400}.af-experience .build-note{font-size:11px;color:var(--af-panel-muted);margin:16px 0 0}.af-experience .code-scene{padding-top:18px}.af-experience .code-scene .build-label{margin-bottom:16px}.af-experience .code-tab{font-size:12px;padding-bottom:10px;border-bottom:1px solid var(--af-border);color:var(--af-panel-ink)}.af-experience .code-tab span{float:right;font-size:10px;color:var(--af-panel-muted)}.af-experience .code-scene pre{font:13px/1.65 Consolas,monospace;margin:16px 0;color:var(--af-panel-ink)}.af-experience .code-purple{color:var(--af-code-purple)}.af-experience .code-blue,.af-experience .code-mint{color:var(--af-code-blue)}.af-experience .code-gold{color:var(--af-code-gold)}.af-experience .frontend-scene{padding:0}.af-experience .frontend-scene .build-label{height:35px;margin:0;padding:12px 18px}.af-experience .frontend-scene img{width:100%;height:335px;object-fit:cover;background:var(--af-canvas)}.af-experience .site-mock{height:335px;padding:18px 22px;background:var(--af-canvas);display:flex;flex-direction:column;gap:16px}.af-experience .site-mock-nav{display:flex;align-items:center;gap:10px}.af-experience .site-mock-nav i{width:18px;height:18px;border-radius:5px;background:var(--mint)}.af-experience .site-mock-nav span{width:44px;height:6px;border-radius:3px;background:var(--af-border)}.af-experience .site-mock-nav span:first-of-type{margin-left:auto}.af-experience .site-mock-hero{flex:1;display:flex;flex-direction:column;justify-content:center;gap:10px;padding:0 6%;border-radius:8px;background:linear-gradient(120deg,var(--af-panel),var(--af-background))}.af-experience .site-mock-hero span{width:55%;height:14px;border-radius:4px;background:color-mix(in srgb,var(--af-panel-ink) 85%,transparent)}.af-experience .site-mock-hero span:nth-child(2){width:40%}.af-experience .site-mock-hero span:nth-child(3){width:48%;height:8px;background:var(--af-border)}.af-experience .site-mock-hero b{width:110px;height:26px;margin-top:8px;border-radius:6px;background:var(--mint)}.af-experience .site-mock-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.af-experience .site-mock-cards span{height:52px;border-radius:6px;background:var(--af-border);border:1px solid var(--af-border)}.af-experience .chapter-copy,.af-experience .service-chapter{display:contents}.af-experience .flow-copy{position:absolute;inset:clamp(108px,15vh,165px) auto auto 6%;width:33%;max-width:420px;z-index:6}.af-experience .flow-copy .eyebrow{display:block;color:var(--mint);font-size:10px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;margin-bottom:12px}.af-experience .flow-copy h2{font:700 clamp(28px,2.5vw,40px) / 1.08 var(--font-hero-display, var(--font-sans, ui-sans-serif, system-ui, sans-serif));letter-spacing:-1.3px;margin-bottom:12px;color:var(--af-foreground)}.af-experience .flow-copy h2 span{font:inherit;letter-spacing:inherit}.af-experience .flow-description{font-size:14px;line-height:1.55;color:var(--af-muted);max-width:390px;margin-bottom:20px}.af-experience .flow-copy ol{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:11px}.af-experience .flow-copy li{position:relative;display:flex;align-items:flex-start;gap:14px;padding:2px 0;opacity:.72}.af-experience .flow-copy li:not(:last-child)::after{content:'';position:absolute;left:11.5px;top:27px;bottom:-9px;width:1.5px;background:color-mix(in srgb,var(--af-border) 70%,transparent)}.af-experience .flow-copy li>span{position:relative;z-index:1;flex-shrink:0;width:24px;height:24px;border-radius:9999px;display:inline-flex;align-items:center;justify-content:center;background:var(--af-panel);border:1.5px solid var(--af-border);font-family:var(--font-hero-mono, var(--font-mono, ui-monospace, monospace));font-size:10px;font-weight:700;color:var(--af-foreground)}.af-experience .flow-copy li h3{font-size:13px;font-weight:600;letter-spacing:-0.01em;color:var(--af-foreground);margin:1px 0 2px}.af-experience .flow-copy li p{font-size:11.5px;color:var(--af-muted);line-height:1.45;margin:0;max-width:none}.af-experience .chapter-nav{position:absolute;bottom:48px;left:6%;right:6%;display:flex;gap:28px;z-index:12}.af-experience .chapter-nav button{background:none;text-align:left;border-top:1px solid var(--af-border);padding:12px 0 8px;position:relative;font-size:12px;font-weight:500;color:var(--af-muted);flex:1}.af-experience .chapter-nav button i{position:absolute;left:0;top:-1px;height:2px;width:0;background:var(--mint);transition:width .35s}.af-experience .chapter-nav button.active{color:var(--af-foreground);font-weight:700}.af-experience .chapter-nav button.active i{width:100%}.af-experience .chapter-nav button:hover{color:var(--af-foreground)}.af-experience .experience-footer{position:absolute;bottom:14px;left:6%;right:6%;display:flex;align-items:center;gap:25px;font-size:8px;letter-spacing:1px;color:var(--af-muted);z-index:12}.af-experience .scroll-hint{color:var(--af-muted)}.af-experience .scroll-hint b{font-size:14px;margin-left:8px}@media(min-width:1600px){.af-experience .stage{width:900px}.af-experience .flow-panel{width:850px}.af-experience .intro{top:24%}}@media(max-width:1100px){.af-experience h1{letter-spacing:-2px;font-size:48px}.af-experience .stage{left:74%}.af-experience .intro{max-width:440px}.af-experience .flow-description{font-size:12px}}@media(max-width:900px){.af-experience .intro h1{font-size:clamp(36px,7vw,58px)}.af-experience .flow-description{font-size:14px;max-width:550px}.af-experience .flow-copy ol{display:flex;flex-direction:row;gap:12px}.af-experience .flow-copy li{flex:1;display:block;padding:8px 0;opacity:1}.af-experience .flow-copy li:not(:last-child)::after{display:none}.af-experience .flow-copy li>span{display:block;margin-bottom:6px}.af-experience .flow-copy li p{font-size:11px}.af-experience .experience-footer{letter-spacing:.2px}}@media(max-width:540px){.af-experience .intro-description{font-size:14px}.af-experience .intro h1{letter-spacing:-1.5px}.af-experience .flow-copy h2{letter-spacing:-1.2px}.af-experience .flow-copy ol{display:block}.af-experience .flow-copy li{display:flex;gap:12px}.af-experience .flow-copy li p{max-width:none}.af-experience .experience-footer{left:6%;right:6%;gap:8px}}.af-experience.simple .ambient{height:100%}.af-experience.simple .intro{position:relative;left:auto;top:auto;padding:130px 6% 40px;max-width:none}.af-experience.simple .chapter-copy{display:block;position:relative;left:auto;top:auto;width:auto;padding:0 6%;z-index:8}.af-experience.simple .service-chapter{position:relative;display:block;padding:50px 0;border-top:1px solid var(--af-border);scroll-margin-top:100px}.af-experience.simple .flow-copy{position:relative;left:auto;top:auto;width:100%;max-width:650px;margin-bottom:30px}.af-experience.simple .intro,.af-experience.simple .flow-copy{opacity:1!important;visibility:visible!important;transform:none!important}.af-experience.simple .flow-copy li{opacity:1!important}.af-experience.simple .stage{display:block;position:relative;left:auto;top:auto;width:100%;height:auto;transform:none!important;perspective:none}.af-experience.simple .world{height:auto;transform-style:flat}.af-experience.simple .flow-panel{position:relative;left:auto;top:auto;width:800px;height:470px;transform:none;zoom:var(--panel-scale, 1)}.af-experience.simple .development-panel,.af-experience.simple .build-scenes{height:auto}.af-experience.simple .build-scene{position:relative;visibility:visible!important;opacity:1!important;transform:none!important;min-height:370px;border-bottom:1px solid var(--af-border)}.af-experience.simple .frontend-scene{min-height:0}.af-experience.simple .chapter-nav,.af-experience.simple .scroll-hint{display:none}.af-experience.simple .experience-footer{bottom:20px}@media(min-width:901px){.af-experience.simple .service-chapter{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:40px;align-items:start}.af-experience.simple .stage{min-width:0}}@media(max-width:900px){.af-experience.simple .flow-copy h2{font-size:34px}.af-experience.simple .service-chapter{padding:45px 0}}.af-experience.simple .node strong{font-size:max(12px,calc(8px / var(--panel-scale, 1)));line-height:1.05;text-align:center;padding:0 8px}@media(max-width:540px){.af-experience.simple .intro{padding-top:120px}.af-experience.simple .node small{display:none}.af-experience.simple .flow-copy h2{font-size:30px}}@media(prefers-reduced-motion:reduce){.af-experience *,.af-experience *:before,.af-experience *:after{scroll-behavior:auto!important;transition:none!important}}.af-experience:not(.simple) .viewport{overflow:clip}.af-experience .scene{position:absolute;inset:0}.af-experience.simple .scene{display:contents}.af-experience .scroll-hint{margin-left:auto}.af-experience[data-layout=phone]:not(.simple) .viewport,.af-experience[data-layout=short]:not(.simple) .viewport{height:100svh;min-height:320px}.af-experience[data-layout=short]:not(.simple) .viewport{min-height:0}.af-experience[data-layout=phone]:not(.simple) .scene,.af-experience[data-layout=short]:not(.simple) .scene{width:100%;height:100%;transform:none}.af-experience[data-layout=phone]:not(.simple) .intro,.af-experience[data-layout=phone]:not(.simple) .flow-copy{left:6%;top:96px;width:88%;max-width:none}.af-experience[data-layout=phone]:not(.simple) .eyebrow{font-size:9px;letter-spacing:1.2px;margin-bottom:12px;gap:8px}.af-experience[data-layout=phone]:not(.simple) .intro h1,.af-experience[data-layout=phone]:not(.simple) .flow-copy h2{font-size:clamp(30px,8vw,38px);line-height:1.06;letter-spacing:-1.5px;margin-bottom:12px}.af-experience[data-layout=phone]:not(.simple) .intro-description,.af-experience[data-layout=phone]:not(.simple) .flow-description{font-size:14px;line-height:1.45;max-width:none;margin-bottom:16px}.af-experience[data-layout=phone]:not(.simple) .primary{min-height:44px;padding:10px 15px;font-size:12px;gap:24px}.af-experience[data-layout=phone]:not(.simple) .flow-copy ol{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:10px}.af-experience[data-layout=phone]:not(.simple) .flow-copy li{display:block;padding:7px 0;opacity:1}.af-experience[data-layout=phone]:not(.simple) .flow-copy li>span{display:none}.af-experience[data-layout=phone]:not(.simple) .flow-copy li h3{font-size:11px;line-height:1.3;margin:0}.af-experience[data-layout=phone]:not(.simple) .flow-copy li p{display:none}.af-experience[data-layout=phone]:not(.simple) .stage{left:50%;top:var(--stage-y,65%);width:800px;height:500px}.af-experience[data-layout=phone]:not(.simple) .flow-panel,.af-experience[data-layout=short]:not(.simple) .flow-panel{width:800px;height:470px}.af-experience[data-layout=phone]:not(.simple) .node strong{font-size:max(12px,calc(9px / var(--panel-fit,1)));line-height:1.05;text-align:center;padding:0 7px}.af-experience[data-layout=phone]:not(.simple) .node-icon{margin-bottom:5px}.af-experience[data-layout=phone]:not(.simple) .node-icon svg{width:max(23px,calc(10px / var(--panel-fit,1)));height:max(23px,calc(10px / var(--panel-fit,1)))}.af-experience[data-layout=phone]:not(.simple) .node small,.af-experience[data-layout=phone]:not(.simple) .canvas-caption,.af-experience[data-layout=phone]:not(.simple) .diagram-note{display:none}.af-experience[data-layout=phone]:not(.simple) .panel-top strong{font-size:max(13px,calc(9px / var(--panel-fit,1)))}.af-experience[data-layout=phone]:not(.simple) .panel-status{font-size:max(10px,calc(8px / var(--panel-fit,1)))}.af-experience[data-layout=phone]:not(.simple) .panel-bottom>span{font-size:max(9px,calc(7px / var(--panel-fit,1)))}.af-experience[data-layout=phone]:not(.simple) .panel-bottom>span:nth-child(2){display:none}.af-experience[data-layout=phone]:not(.simple) .panel-bottom .run-mark{margin-left:auto}.af-experience[data-layout=phone]:not(.simple) .chapter-nav,.af-experience[data-layout=short]:not(.simple) .chapter-nav{left:6%;right:6%;bottom:16px;gap:12px;overflow-x:auto;scrollbar-width:none;padding-top:2px}.af-experience[data-layout=phone]:not(.simple) .chapter-nav::-webkit-scrollbar,.af-experience[data-layout=short]:not(.simple) .chapter-nav::-webkit-scrollbar{display:none}.af-experience[data-layout=phone]:not(.simple) .chapter-nav button,.af-experience[data-layout=short]:not(.simple) .chapter-nav button{flex:1 0 auto;min-width:44px;min-height:44px;padding:12px 0 8px;font-size:11px;white-space:nowrap}.af-experience[data-layout=phone]:not(.simple) .experience-footer,.af-experience[data-layout=short]:not(.simple) .experience-footer{display:none}.af-experience[data-layout=short]:not(.simple) .intro,.af-experience[data-layout=short]:not(.simple) .flow-copy{top:70px;left:5%;width:38%;max-width:none}.af-experience[data-layout=short]:not(.simple) .eyebrow{font-size:9px;letter-spacing:1px;margin-bottom:10px}.af-experience[data-layout=short]:not(.simple) .intro h1,.af-experience[data-layout=short]:not(.simple) .flow-copy h2{font-size:28px;line-height:1.05;letter-spacing:-1px;margin-bottom:10px}.af-experience[data-layout=short]:not(.simple) .intro-description,.af-experience[data-layout=short]:not(.simple) .flow-description{font-size:12px;line-height:1.4;margin-bottom:12px;max-width:none}.af-experience[data-layout=short]:not(.simple) .primary{min-height:44px;font-size:11px;padding:10px 14px;gap:20px}.af-experience[data-layout=short]:not(.simple) .flow-copy ol{display:block;margin-top:8px}.af-experience[data-layout=short]:not(.simple) .flow-copy li{display:flex;gap:8px;padding:5px 0;opacity:1}.af-experience[data-layout=short]:not(.simple) .flow-copy li>span{display:inline-flex;width:auto;height:auto;border:0;background:transparent;margin:0;padding:0}.af-experience[data-layout=short]:not(.simple) .flow-copy li h3{font-size:11px;line-height:1.3;margin:0}.af-experience[data-layout=short]:not(.simple) .flow-copy li p{display:none}.af-experience[data-layout=short]:not(.simple) .stage{left:75%;top:var(--stage-y,48%);width:800px;height:500px}@media(max-height:320px){.af-experience[data-layout=short]:not(.simple) .intro,.af-experience[data-layout=short]:not(.simple) .flow-copy{top:8px}.af-experience[data-layout=short]:not(.simple) .eyebrow{font-size:8px;margin-bottom:6px}.af-experience[data-layout=short]:not(.simple) .intro h1,.af-experience[data-layout=short]:not(.simple) .flow-copy h2{font-size:24px;margin-bottom:8px}.af-experience[data-layout=short]:not(.simple) .intro-description,.af-experience[data-layout=short]:not(.simple) .flow-description{font-size:11px;line-height:1.35;margin-bottom:8px}.af-experience[data-layout=short]:not(.simple) .flow-copy ol{margin-top:6px}.af-experience[data-layout=short]:not(.simple) .flow-copy li{padding:0}.af-experience[data-layout=short]:not(.simple) .flow-copy li h3{font-size:10px;line-height:1.2}}.af-experience[data-layout=phone]:not(.simple) .chapter-nav{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;overflow:visible}.af-experience[data-layout=phone]:not(.simple) .chapter-nav button{min-width:0;white-space:normal;text-align:left;line-height:1.25}@media(min-width:901px)and (max-width:1100px){.af-experience[data-layout=desktop]:not(.simple) .intro{width:44%;max-width:none}.af-experience[data-layout=desktop]:not(.simple) .intro h1{font-size:clamp(36px,4vw,46px);letter-spacing:-2px}.af-experience[data-layout=desktop]:not(.simple) .intro-description{font-size:14px}}";

const icons: Record<IconName, typeof MessageSquare> = {
  "message-square": MessageSquare,
  bot: Bot,
  check: Check,
  "user-round": UserRound,
  mail: Mail,
  "shield-check": ShieldCheck,
  database: Database,
  bell: Bell,
  cpu: Cpu,
  activity: Activity,
  layers: Layers,
  workflow: Workflow,
  monitor: Monitor,
  gauge: Gauge,
  "file-spreadsheet": FileSpreadsheet,
};

const staticLayoutFix = `
.af-experience.simple .viewport { height: auto; min-height: 0; overflow: visible; }
.af-experience.simple .experience-footer { position: relative; left: auto; right: auto; bottom: auto; margin: 0 6%; padding: 24px 0 30px; }
.af-experience .lv-bd-wrap { margin-top: 14px; border: 1px solid var(--af-border); border-radius: 8px; background: var(--af-panel); padding: 18px 16px; display: flex; flex-direction: column; gap: 16px; }
.af-experience .lv-bd-loop { position: relative; border: 2px solid color-mix(in srgb, var(--af-panel-ink) 32%, var(--af-border)); border-radius: 6px; padding: 22px 14px 18px; background: color-mix(in srgb, var(--af-canvas) 75%, var(--af-panel)); }
.af-experience .lv-bd-loop-tag { position: absolute; top: -10px; left: 12px; background: var(--af-panel); border: 1px solid var(--af-border); border-radius: 3px; padding: 1px 8px; font: 700 9px/1.6 var(--font-hero-mono, monospace); letter-spacing: 0.08em; color: var(--af-panel-ink); }
.af-experience .lv-bd-chain { display: flex; align-items: center; gap: 6px; justify-content: space-between; }
.af-experience .lv-vi-node { flex: 1; min-width: 0; border: 1.5px solid var(--vi-accent, var(--af-code-blue)); border-radius: 6px; background: var(--af-panel); padding: 9px 7px; text-align: center; box-shadow: 0 3px 0 var(--af-depth); }
.af-experience .lv-vi-node strong { display: block; font: 700 10px/1.25 var(--font-hero-mono, monospace); color: var(--af-panel-ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.af-experience .lv-vi-node small { display: block; font: 600 8px/1.3 var(--font-hero-mono, monospace); letter-spacing: 0.05em; color: var(--vi-accent, var(--af-panel-muted)); margin-top: 4px; text-transform: uppercase; }
.af-experience .lv-wires { width: 22px; flex-shrink: 0; display: flex; flex-direction: column; gap: 5px; }
.af-experience .lv-wires span { display: block; height: 2px; border-radius: 2px; }
.af-experience .lv-wire-data { background: #0284c7; }
.af-experience .lv-wire-err { background: #d97706; opacity: 0.85; }
.af-experience .lv-bd-meta { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; font: 600 9.5px/1.4 var(--font-hero-mono, monospace); color: var(--af-panel-muted); border-top: 1px solid var(--af-border); padding-top: 10px; }
.af-experience .frontend-scene { display: flex; flex-direction: column; padding: 0; background: #ffffff; }
.af-experience .frontend-scene .build-label { flex-shrink: 0; height: 32px; margin: 0; padding: 9px 18px; background: var(--af-canvas); }
.af-experience .lv-ide-toolbar { flex-shrink: 0; height: 28px; display: flex; align-items: center; gap: 10px; padding: 0 16px; background: #f1f5f9; border-top: 1px solid var(--af-border); border-bottom: 1px solid var(--af-border); font: 600 9.5px/1 var(--font-hero-mono, monospace); color: #334155; }
.af-experience .lv-ide-btns { display: inline-flex; align-items: center; gap: 7px; color: #0B2340; font-size: 11px; }
.af-experience .lv-ide-run { display: inline-flex; align-items: center; justify-content: center; width: 18px; height: 18px; border-radius: 3px; background: #ffffff; border: 1px solid #cbd5e1; color: #059669; font-size: 9px; }
.af-experience .lv-ide-pill { margin-left: auto; padding: 3px 7px; border-radius: 3px; background: #ffffff; border: 1px solid #cbd5e1; font-size: 8.5px; letter-spacing: 0.06em; color: #475569; }
.af-experience .lv-ide-viewport { flex: 1; min-height: 0; width: 100%; background: #ffffff; padding: 6px 12px 8px; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.af-experience .frontend-scene .lv-ide-viewport img { width: 100%; height: 100%; max-height: 100%; object-fit: contain; background: #ffffff; display: block; }
.af-experience[data-layout=phone]:not(.simple) .flow-copy li:not(:last-child)::after,
.af-experience[data-layout=short]:not(.simple) .flow-copy li:not(:last-child)::after { display: none; }
`;

const combinedHeroStyles = heroStyles + staticLayoutFix + SPLIT_HERO_CSS;

function WorkflowPanel({ chapter }: { chapter: WorkflowChapter }) {
  const canvas = useRef<HTMLDivElement>(null);
  const wire = useRef<SVGPathElement>(null);
  const signal = useRef<SVGPathElement>(null);
  const gradientId = `flow-gradient-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const { diagram } = chapter;
  const [g0, g1, g2] = diagram.gradient ?? [chapter.color, chapter.color, chapter.color];

  useLayoutEffect(() => {
    const root = canvas.current!;
    const update = () => {
      const nodes = Array.from(root.querySelectorAll(".node")) as HTMLElement[];
      const point = (i: number, side: string) => {
        const n = nodes[i];
        return {
          x:
            n.offsetLeft +
            (side === "right" ? n.offsetWidth : side === "left" ? 0 : n.offsetWidth / 2),
          y:
            n.offsetTop +
            (side === "bottom" ? n.offsetHeight : side === "top" ? 0 : n.offsetHeight / 2),
        };
      };
      const d = diagram.edges.filter(({ from, to }) => nodes[from] && nodes[to])
        .map(({ from, to, out = "right", in: input = "left" }) => {
          const a = point(from, out),
            b = point(to, input);
          return out === "bottom"
            ? `M${a.x} ${a.y} C${a.x} ${(a.y + b.y) / 2},${b.x} ${(a.y + b.y) / 2},${b.x} ${b.y}`
            : `M${a.x} ${a.y} C${(a.x + b.x) / 2} ${a.y},${(a.x + b.x) / 2} ${b.y},${b.x} ${b.y}`;
        })
        .join(" ");
      wire.current?.setAttribute("d", d);
      signal.current?.setAttribute("d", d);
    };
    const observer = new ResizeObserver(update);
    observer.observe(root);
    update();
    return () => observer.disconnect();
  }, [diagram]);

  return (
    <>
      <div className="panel-top">
        <span className="panel-mark">
          <Workflow />
        </span>
        <strong>{chapter.name}</strong>
        <span className="panel-status">
          <b />
          {chapter.panelLabel ?? chapter.status}
        </span>
        <span className="panel-menu">···</span>
      </div>
      <div className="panel-body">
        <aside className="rail">
          <Monitor />
          <Workflow />
          <Cpu />
          <span />
          <Settings />
        </aside>
        <div className="canvas" ref={canvas}>
          <div className="canvas-caption">
            <Activity />
            {chapter.tag}
          </div>
          <svg className="connections">
            <defs>
              <linearGradient id={gradientId}>
                <stop stopColor={g0} />
                <stop offset=".5" stopColor={g1} />
                <stop offset="1" stopColor={g2} />
              </linearGradient>
            </defs>
            <path className="main-wire" ref={wire} stroke={`url(#${gradientId})`} />
            <path className="signal" ref={signal} />
          </svg>
          <div className="nodes">
            {diagram.nodes.map((node, i) => {
              const Icon = icons[node.icon] ?? GitBranch;
              return (
                <div
                  className={`node node-${i}`}
                  data-step={node.step}
                  key={`${node.label}-${i}`}
                  style={
                    {
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      "--node-color": node.color,
                    } as CSSProperties
                  }
                >
                  <div className="node-face">
                    <span className="node-glow" />
                    <div className="node-icon">
                      <Icon />
                    </div>
                    <strong>{node.label}</strong>
                    <small>{node.caption}</small>
                  </div>
                  {(["left", "right", "top", "bottom"] as const).map((side) => (
                    <span
                      key={side}
                      className={`port ${side}`}
                      hidden={
                        !diagram.edges.some(
                          ({ from, to, out = "right", in: input = "left" }) =>
                            (from === i && out === side) || (to === i && input === side),
                        )
                      }
                    />
                  ))}
                </div>
              );
            })}
          </div>
          <p className="diagram-note">{diagram.note}</p>
        </div>
      </div>
      <div className="panel-bottom">
        <span>
          <ShieldCheck />
          {chapter.status}
        </span>
        <span>{chapter.footerLabel}</span>
        <span className="run-mark">
          <Play />
        </span>
      </div>
    </>
  );
}

function DevelopmentPanel({ chapter }: { chapter: BuildChapter }) {
  const site = chapter.finishedSite;
  return (
    <>
      <div className="panel-top">
        <span className="panel-mark">
          <Cpu />
        </span>
        <strong>{chapter.name}</strong>
        <span className="panel-status">
          <b />
          {chapter.status}
        </span>
      </div>
      <div className="build-scenes">
        <section className="build-scene data-scene">
          <div className="build-label">LABVIEW PROJECT EXPLORER <span>{chapter.tag}</span></div>
          <h3>{chapter.title.join(" ")}</h3>
          <div className="db-toolbar"><b>VEST_ATE_Station.lvproj</b><span>LabVIEW 2024+ · 64-bit RT</span></div>
          <table><thead><tr><th>VI / Target</th><th>Execution Role</th></tr></thead>
            <tbody>{chapter.steps.map((step, index) => <tr key={`${step.title}-${index}`}><td>{step.title}</td><td>{step.body}</td></tr>)}</tbody>
          </table>
          <p className="build-note">{chapter.description}</p>
        </section>
        <section className="build-scene code-scene">
          <div className="build-label">BLOCK DIAGRAM G-DATAFLOW <span>NI-DAQmx · Error Cluster</span></div>
          <div className="code-tab">VEST_DAQ_Engine.vi — Block Diagram <span>1 kHz Timed While Loop</span></div>
          <div className="lv-bd-wrap">
            <div className="lv-bd-loop">
              <span className="lv-bd-loop-tag">PRODUCER / CONSUMER WHILE LOOP</span>
              <div className="lv-bd-chain">
                <div className="lv-vi-node" style={{ "--vi-accent": "#0B2340" } as CSSProperties}>
                  <strong>DAQmx Create</strong>
                  <small>AI / DI Task</small>
                </div>
                <div className="lv-wires"><span className="lv-wire-data" /><span className="lv-wire-err" /></div>
                <div className="lv-vi-node" style={{ "--vi-accent": "#0284c7" } as CSSProperties}>
                  <strong>Sample Clock</strong>
                  <small>100 kS/s Sync</small>
                </div>
                <div className="lv-wires"><span className="lv-wire-data" /><span className="lv-wire-err" /></div>
                <div className="lv-vi-node" style={{ "--vi-accent": "#E7651A" } as CSSProperties}>
                  <strong>DAQmx Read</strong>
                  <small>Waveform DBL</small>
                </div>
                <div className="lv-wires"><span className="lv-wire-data" /><span className="lv-wire-err" /></div>
                <div className="lv-vi-node" style={{ "--vi-accent": "#059669" } as CSSProperties}>
                  <strong>FFT &amp; Limits</strong>
                  <small>Pass / Fail</small>
                </div>
                <div className="lv-wires"><span className="lv-wire-data" /><span className="lv-wire-err" /></div>
                <div className="lv-vi-node" style={{ "--vi-accent": "#7c3aed" } as CSSProperties}>
                  <strong>TDMS Write</strong>
                  <small>Binary Stream</small>
                </div>
              </div>
            </div>
            <div className="lv-bd-meta">
              <span>WIRE: WFM DBL + ERROR CLUSTER</span>
              <span>DMA FIFO: 0 DROPPED SAMPLES</span>
              <span>VI ANALYZER: 100% PASS</span>
            </div>
          </div>
        </section>
        <section className="build-scene frontend-scene">
          <div className="build-label">LABVIEW BLOCK DIAGRAM <span>{site?.label ?? "Turnkey Station"}</span></div>
          <div className="lv-ide-toolbar">
            <div className="lv-ide-btns" aria-hidden="true">
              <span className="lv-ide-run">▶</span>
              <span>↻</span>
              <span>⏸</span>
            </div>
            <span>VEST_ATE_Main.vi * — Block Diagram</span>
            <span className="lv-ide-pill">NI LABVIEW 2024 · 64-BIT</span>
          </div>
          {site ? (
            <div className="lv-ide-viewport">
              <img src={site.src} alt={site.alt} width={site.width} height={site.height} />
            </div>
          ) : (
            <div className="site-mock"><div className="site-mock-nav"><i /><span /><span /><span /></div><div className="site-mock-hero"><span /><span /><span /><b /></div><div className="site-mock-cards"><span /><span /><span /></div></div>
          )}
        </section>
      </div>
      <div className="panel-bottom">{chapter.footer}</div>
    </>
  );
}

gsap.registerPlugin(ScrollTrigger, useGSAP);

const INTRO = 1;
const CHAPTER = 5;
const FINALE_OFFSET = 4.2;
const FINALE_HOLD = 0.8;

function RichLines({ text }: { text: EmphasisText }) {
  let runningDelay = 0.08;
  const step = 0.035;

  return (
    <>
      {text.lines.map((line, i) => {
        const at = text.emphasis ? line.indexOf(text.emphasis) : -1;
        const dir = i % 2 === 0 ? "1" : "-1";
        const baseDelay = runningDelay;
        runningDelay += line.length * step + 0.08;

        return (
          <span
            key={i}
            data-split-dir={dir}
            className="intro-split-line block will-change-transform"
          >
            {at < 0 ? (
              renderAnimatedLetters(line, baseDelay, step)
            ) : (
              <>
                {line.slice(0, at) && renderAnimatedLetters(line.slice(0, at), baseDelay, step)}
                <em>
                  {renderAnimatedLetters(
                    text.emphasis!,
                    baseDelay + at * step,
                    step,
                  )}
                </em>
                {line.slice(at + text.emphasis!.length) &&
                  renderAnimatedLetters(
                    line.slice(at + text.emphasis!.length),
                    baseDelay + (at + text.emphasis!.length) * step,
                    step,
                  )}
              </>
            )}
          </span>
        );
      })}
    </>
  );
}

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export type DimensionalWorkflowHeroProps = {
  content: ScrollExperienceContent;
  accent?: string;
  className?: string;
  style?: CSSProperties;
  motion?: ScrollExperienceMotion;
  breadcrumbs?: BreadcrumbItem[];
};

export default function DimensionalWorkflowHero({ content, motion, accent, className = "", style, breadcrumbs }: DimensionalWorkflowHeroProps) {
  const instanceId = `dimensional-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const chapters = content.chapters;
  const count = chapters.length;
  const viewportsPerChapter = Number.isFinite(motion?.viewportsPerChapter) ? Math.max(0.5, motion!.viewportsPerChapter!) : 1.35;
  const maxChapterScroll = Number.isFinite(motion?.maxChapterScroll) ? Math.max(400, motion!.maxChapterScroll!) : 1350;
  const scrub = Number.isFinite(motion?.scrub) ? Math.max(0, motion!.scrub!) : 0.65;
  const finaleAt = INTRO + (count - 1) * CHAPTER + FINALE_OFFSET;

  const root = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const position = useRef(-1);
  const restorePosition = useRef<number | null>(null);
  const [geometryRevision, setGeometryRevision] = useState(0);
  const stableProgress = useRef(0);
  const stableActive = useRef(false);
  const resizeProgress = useRef<number | null>(null);
  const rebuilding = useRef(false);

  const timeFor = (tl: gsap.core.Timeline, at: number) =>
    at < 0 ? 0 : at >= count ? tl.duration() : tl.labels[`flow-${at}`];

  const scrollToPosition = (at: number, behavior: ScrollBehavior) => {
    const tl = timeline.current,
      trigger = tl?.scrollTrigger;
    if (tl && trigger) {
      const targetTop = trigger.start + (timeFor(tl, at) / tl.duration()) * (trigger.end - trigger.start);
      const lenis = typeof window !== "undefined" ? (window as any).__vestLenis : null;
      if (lenis && typeof lenis.scrollTo === "function") {
        lenis.scrollTo(targetTop, { immediate: behavior === "instant" });
      } else {
        window.scrollTo({ top: targetTop, behavior });
      }
      return;
    }
    const element = root.current;
    const target =
      at < 0
        ? element
        : at >= count
          ? element?.querySelector(`[data-chapter="${count - 1}"]`)
          : element?.querySelector(`[data-chapter="${at}"]`);
    target?.scrollIntoView({ behavior: "instant", block: "start" });
  };

  useGSAP(
    () => {
      if (!count || !root.current) return;
      const element = root.current;
      const viewport = element.querySelector<HTMLElement>(".viewport")!;
      const scene = element.querySelector<HTMLElement>(".scene")!;
      let panelFit = 0.85;
      let stageY = 0.45;
      let layout = "desktop";
      let fittedWidth = 0, fittedHeight = 0, fittedCopyBottom = 0;
      let fittedWindowWidth = 0, fittedWindowHeight = 0;
      const copyBottom = () => Math.max(...Array.from(element.querySelectorAll<HTMLElement>(".intro,.flow-copy"), copy => copy.offsetTop + copy.offsetHeight));
      const fitScene = () => {
        const width = element.clientWidth;
        const height = window.innerHeight;
        layout = height < 500 ? "short" : width <= 900 ? "phone" : "desktop";
        element.dataset.layout = layout;
        const sceneHeight = viewport.clientHeight;
        fittedWidth = width;
        fittedHeight = sceneHeight;
        fittedWindowWidth = window.innerWidth;
        fittedWindowHeight = window.innerHeight;
        fittedCopyBottom = copyBottom();
        if (layout === "phone") {
          const top = fittedCopyBottom + 35;
          const bottom = sceneHeight - 90;
          panelFit = Math.max(0.2, Math.min(width * 0.85 / 800, (bottom - top) / 470, 0.75));
          stageY = Math.min(sceneHeight - 90 - 235 * panelFit, Math.max(top + 235 * panelFit, sceneHeight * 0.61)) / sceneHeight;
        } else if (layout === "short") {
          panelFit = Math.min(width * 0.48 / 800, (sceneHeight - 100) / 470);
          stageY = 0.46;
        } else {
          const safeTop = 104;
          const safeBottom = 96;
          const availHeight = Math.max(300, sceneHeight - safeTop - safeBottom);
          panelFit = Math.max(0.54, Math.min(width * 0.49 / 800, availHeight / 470, 0.86));
          stageY = (safeTop + availHeight / 2) / sceneHeight;
        }
        element.style.setProperty("--panel-fit", String(panelFit));
        element.style.setProperty("--stage-y", `${stageY * 100}%`);
      };
      fitScene();
      const media = gsap.matchMedia(element);
      const sections = Array.from(element.querySelectorAll(".service-chapter")) as HTMLElement[];
      let scaleFrame = 0;
      const resize = new ResizeObserver(() => {
        cancelAnimationFrame(scaleFrame);
        scaleFrame = requestAnimationFrame(() => {
          sections.forEach((section) => {
            const width = (section.querySelector(".stage") as HTMLElement | null)?.clientWidth ?? section.clientWidth;
            const scale = String(Math.min(1, width / 800));
            if (section.style.getPropertyValue("--panel-scale") !== scale) {
              section.style.setProperty("--panel-scale", scale);
            }
          });
        });
      });
      sections.forEach((section) => resize.observe(section.querySelector(".stage")!));

      media.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const animated = context.conditions?.motion;
          element.classList.toggle("simple", !animated);
          if (!animated) return;
          fitScene();

          const panels = Array.from(element.querySelectorAll(".flow-panel")) as HTMLElement[];
          const copies = Array.from(element.querySelectorAll(".flow-copy")) as HTMLElement[];
          const stages = Array.from(element.querySelectorAll(".stage")) as HTMLElement[];
          const nav = Array.from(element.querySelectorAll(".chapter-nav button")) as HTMLButtonElement[];
          const mid = (count - 1) / 2;
          const midIndex = Math.round(mid);

          const stageAt = (left: number, top: number) => ({
            x: (_: number, el: HTMLElement) => scene.clientWidth * left - el.offsetLeft,
            y: (_: number, el: HTMLElement) => scene.clientHeight * top - el.offsetTop,
          });

          gsap.set(stages, { xPercent: -50, yPercent: -50, x: 0, y: 0 });
          gsap.set(panels, {
            xPercent: -50,
            yPercent: -50,
            transformPerspective: 1500,
            transformOrigin: "50% 50%",
          });
          panels.forEach((p, i) =>
            gsap.set(p, {
              x: layout === "desktop" ? 60 + (i - mid) * (scene.clientWidth < 1100 ? 120 : 230) : (i - mid) * Math.min(40, scene.clientWidth * 0.08),
              y: layout === "desktop" ? 35 + (i === midIndex ? -10 : 35) : (i === midIndex ? -6 : 10),
              z: -i * 100,
              rotationY: -32,
              rotationX: 12,
              rotationZ: -3,
              scale: layout === "desktop" ? (scene.clientWidth < 1100 ? 0.52 : 0.68) : panelFit * 0.8,
              autoAlpha: i === 0 ? 1 : 0.9,
              zIndex: count - i,
            }),
          );
          for (let pass = 0; pass < 3 && count > 1; pass++) {
            const overflow =
              (panels[count - 1].getBoundingClientRect().right - viewport.getBoundingClientRect().right) + (layout === "desktop" ? 40 : 12);
            if (overflow <= 1) break;
            panels.forEach((p, i) => gsap.set(p, { x: `-=${(overflow * i) / (count - 1)}` }));
          }
          gsap.set(copies, { autoAlpha: 0, y: 20 });
          chapters.forEach((chapter, i) => {
            if (chapter.kind !== "build") return;
            const scenes = Array.from(panels[i].querySelectorAll(".build-scene")) as HTMLElement[];
            gsap.set(scenes, { autoAlpha: 0, x: 35 });
            gsap.set(scenes[0], { autoAlpha: 1, x: 0 });
          });

          let ownedTrigger: ScrollTrigger | undefined;
          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            onUpdate() {
              if (!rebuilding.current && element.clientWidth === fittedWidth && viewport.clientHeight === fittedHeight) {
                stableProgress.current = this.progress();
                stableActive.current = !!ownedTrigger?.isActive;
              }
              const time = this.time();
              const active =
                time < INTRO - 0.3
                  ? -1
                  : Math.min(count - 1, Math.max(0, Math.floor((time - INTRO) / CHAPTER)));
              position.current = active;
              nav.forEach((button, i) => {
                button.classList.toggle("active", i === active);
                if (i === active) button.setAttribute("aria-current", "step");
                else button.removeAttribute("aria-current");
              });
              copies.forEach((copy, i) => copy.setAttribute("aria-hidden", String(i !== active)));
            },
            scrollTrigger: {
              trigger: element.querySelector(".experience-section"),
              start: "top top",
              end: () =>
                `+=${Math.min(viewport.clientHeight * viewportsPerChapter, maxChapterScroll) * count}`,
              pin: viewport,
              scrub,
              invalidateOnRefresh: true,
            },
          });
          timeline.current = tl;
          ownedTrigger = tl.scrollTrigger;

          tl.to('.intro-split-line[data-split-dir="1"]', { x: "32vw", duration: 0.65, ease: "power2.inOut" }, 0)
            .to('.intro-split-line[data-split-dir="-1"]', { x: "-32vw", duration: 0.65, ease: "power2.inOut" }, 0)
            .to(".intro", { autoAlpha: 0, y: -32, duration: 0.55 }, 0.1)
            .to(
              stages,
              { ...stageAt(layout === "phone" ? 0.5 : layout === "short" ? 0.75 : 0.67, stageY), duration: 1 },
              0,
            );

          chapters.forEach((chapter, i) => {
            const t = INTRO + i * CHAPTER;
            tl.addLabel(`flow-${i}`, t + 0.6);
            panels.forEach((panel, j) =>
              tl.to(
                panel,
                {
                  x: j === i ? 0 : j < i ? -580 : 530,
                  y: j === i ? 0 : 40,
                  z: j === i ? 50 : -500,
                  rotationY: j === i ? -8 : j < i ? 35 : -35,
                  rotationX: j === i ? 5 : 12,
                  rotationZ: 0,
                  scale: () => (j === i ? panelFit : panelFit * 0.74),
                  autoAlpha: j === i ? 1 : 0,
                  zIndex: j === i ? 10 : 1,
                  duration: 1,
                },
                t - 0.7,
              ),
            );
            tl.to(copies[i], { autoAlpha: 1, y: 0, duration: 0.55 }, t);
            const items = copies[i].querySelectorAll("li");
            const animateStepItem = (item: Element | undefined, at: number) => {
              if (!item) return;
              tl.to(item, { opacity: 1, duration: 0.25 }, at);
              const badge = item.querySelector("span");
              if (badge) {
                tl.to(
                  badge,
                  {
                    backgroundColor: chapter.color,
                    borderColor: chapter.color,
                    color: "#ffffff",
                    boxShadow: `0 0 0 4px ${chapter.color}24`,
                    duration: 0.25,
                  },
                  at,
                );
              }
            };

            if (chapter.kind === "build") {
              const scenes = Array.from(panels[i].querySelectorAll(".build-scene")) as HTMLElement[];
              scenes.forEach((buildScene, j) => {
                const at = t + 0.35 + j * 0.95;
                if (j > 0)
                  tl.to(scenes[j - 1], { autoAlpha: 0, x: -35, duration: 0.3 }, at).to(
                    buildScene,
                    { autoAlpha: 1, x: 0, duration: 0.4 },
                    at + 0.08,
                  );
                animateStepItem(items[j], at);
              });
            } else {
              const signalEl = panels[i].querySelector(".signal");
              if (signalEl) {
                tl.fromTo(
                  signalEl,
                  { strokeDashoffset: 0 },
                  { strokeDashoffset: -290, duration: 3.4, ease: "none", immediateRender: false },
                  t + 0.3,
                );
              }
              chapter.steps.forEach((_, j) => {
                const at = t + 0.4 + j * 0.9;
                const faces = panels[i].querySelectorAll(`.node[data-step="${j}"] .node-face`);
                const glows = panels[i].querySelectorAll(`.node[data-step="${j}"] .node-glow`);
                if (!faces.length) return;
                tl.to(faces, { z: 45, y: -8, scale: 1.04, duration: 0.28 }, at)
                  .to(glows, { opacity: 1, duration: 0.28 }, at)
                  .to(faces, { z: 0, y: 0, scale: 1, duration: 0.25 }, at + 0.45)
                  .to(glows, { opacity: 0, duration: 0.25 }, at + 0.45);
                animateStepItem(items[j], at);
              });
            }
            if (i < count - 1) {
              tl.to(copies[i], { autoAlpha: 0, y: -20, duration: 0.4 }, t + 3.8);
            } else {
              tl.to({}, { duration: FINALE_HOLD }, t + 3.8);
            }
          });

          const trigger = tl.scrollTrigger!;
          let resumeProgress: number | null = null;
          const rememberProgress = () => {
            resumeProgress = !rebuilding.current && element.clientWidth === fittedWidth && viewport.clientHeight === fittedHeight && stableActive.current ? stableProgress.current : null;
          };
          const restoreProgress = () => {
            if (resumeProgress === null) return;
            const progress = resumeProgress;
            resumeProgress = null;
            window.scrollTo({
              top: trigger.start + progress * (trigger.end - trigger.start),
              behavior: "instant",
            });
          };
          ScrollTrigger.addEventListener("refreshInit", rememberProgress);
          ScrollTrigger.addEventListener("refresh", restoreProgress);

          return () => {
            element.classList.add("simple");
            ScrollTrigger.removeEventListener("refreshInit", rememberProgress);
            ScrollTrigger.removeEventListener("refresh", restoreProgress);
            timeline.current = null;
            copies.forEach((c) => c.removeAttribute("aria-hidden"));
            nav.forEach((n) => {
              n.classList.remove("active");
              n.removeAttribute("aria-current");
            });
          };
        },
      );

      let mounted = true;
      let rebuildTimer: ReturnType<typeof setTimeout> | undefined;
      const scheduleRebuild = () => {
        if (!mounted || element.classList.contains("simple")) return;
        if (!rebuilding.current) resizeProgress.current = stableActive.current ? stableProgress.current : null;
        rebuilding.current = true;
        clearTimeout(rebuildTimer);
        rebuildTimer = setTimeout(() => {
          if (mounted) setGeometryRevision(revision => revision + 1);
        }, 120);
      };
      const viewportResize = new ResizeObserver(() => {
        if (Math.abs(element.clientWidth - fittedWidth) > 1 || Math.abs(viewport.clientHeight - fittedHeight) > 1) scheduleRebuild();
      });
      viewportResize.observe(element);
      viewportResize.observe(viewport);

      const browserResize = () => {
        if (Math.abs(window.innerWidth - fittedWindowWidth) > 1 || Math.abs(window.innerHeight - fittedWindowHeight) > 1) scheduleRebuild();
      };
      window.addEventListener("resize", browserResize);
      window.addEventListener("orientationchange", scheduleRebuild);
      window.visualViewport?.addEventListener("resize", browserResize);

      let frame = 0;
      if (resizeProgress.current !== null) {
        const progress = resizeProgress.current;
        resizeProgress.current = null;
        restorePosition.current = null;
        frame = requestAnimationFrame(() => {
          if (!mounted) return;
          ScrollTrigger.refresh();
          const tl = timeline.current;
          const trigger = tl?.scrollTrigger;
          if (tl && trigger) {
            trigger.scroll(trigger.start + progress * (trigger.end - trigger.start));
            tl.progress(progress);
            stableProgress.current = progress;
            stableActive.current = trigger.isActive;
          }
          rebuilding.current = false;
        });
      } else if (restorePosition.current !== null) {
        const at = restorePosition.current;
        restorePosition.current = null;
        frame = requestAnimationFrame(() => {
          if (!mounted) return;
          ScrollTrigger.refresh();
          scrollToPosition(at, "instant");
          rebuilding.current = false;
        });
      } else rebuilding.current = false;

      document.fonts.ready.then(() => {
        if (!mounted) return;
        if (Math.abs(copyBottom() - fittedCopyBottom) > 1) scheduleRebuild();
        else ScrollTrigger.refresh();
      });
      return () => {
        if (!rebuilding.current && timeline.current && restorePosition.current === null) restorePosition.current = position.current;
        mounted = false;
        clearTimeout(rebuildTimer);
        cancelAnimationFrame(frame);
        cancelAnimationFrame(scaleFrame);
        resize.disconnect();
        viewportResize.disconnect();
        window.removeEventListener("resize", browserResize);
        window.removeEventListener("orientationchange", scheduleRebuild);
        window.visualViewport?.removeEventListener("resize", browserResize);
        media.revert();
      };
    },
    { scope: root, dependencies: [content, viewportsPerChapter, maxChapterScroll, scrub, geometryRevision], revertOnUpdate: true },
  );

  if (!count) return null;
  return (
    <div ref={root} className={`af-experience simple ${className}`} style={{ ...(accent ? { "--color-hero-accent": accent } : {}), ...style } as CSSProperties}>
      <style dangerouslySetInnerHTML={{ __html: combinedHeroStyles }} />
      <a className="skip" href={content.skip.target} onClick={() => {
        if (!content.skip.target.startsWith("#")) return;
        const target = document.getElementById(content.skip.target.slice(1));
        requestAnimationFrame(() => { target?.scrollIntoView({ behavior: "instant" }); target?.focus({ preventScroll: true }); });
      }}>
        {content.skip.label}
      </a>
      <section className="experience-section" id={instanceId} aria-label={content.ariaLabel}>
        <div className="viewport">
          <div className="scene">
          <div className="ambient" />
          <div className="intro">
            {breadcrumbs && breadcrumbs.length > 0 && (
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider !text-slate-500 mb-4"
              >
                {breadcrumbs.map((crumb, idx) => (
                  <Fragment key={`${crumb.label}-${idx}`}>
                    {idx > 0 && (
                      <ChevronRight className="!w-3.5 !h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                    )}
                    {crumb.href ? (
                      <Link href={crumb.href} className="!text-slate-500 hover:!text-[#E7651A] transition-colors">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="!text-[#0B2340]">{crumb.label}</span>
                    )}
                  </Fragment>
                ))}
              </nav>
            )}
            {content.intro.eyebrow && (
              <p className="eyebrow">
                <span />
                {content.intro.eyebrow}
              </p>
            )}
            <h1>
              <RichLines text={content.intro.title} />
            </h1>
            <p className="intro-description">
              {content.intro.description.map((line, i) => (
                <Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </Fragment>
              ))}
            </p>
            <button
              type="button"
              className="btn-box group transition-all duration-200"
              onClick={() => scrollToPosition(0, "smooth")}
            >
              <span>{content.intro.cta}</span>
              <ArrowUpRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
          <div className="chapter-copy">
            {chapters.map((chapter, i) => (
              <section
                className="service-chapter"
                id={`${instanceId}-flow-${i}`}
                data-chapter={i}
                key={chapter.name}
                style={{ "--accent": chapter.color } as CSSProperties}
              >
                <article className="flow-copy">
                  <p className="eyebrow">{chapter.tag}</p>
                  <h2>
                    {chapter.title.map((line, j) => (
                      <span key={line}>
                        {j > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </h2>
                  <p className="flow-description">{chapter.description}</p>
                  <ol>
                    {chapter.steps.map((step, stepIndex) => (
                      <li key={step.title}>
                        <span aria-hidden="true">{String(stepIndex + 1).padStart(2, "0")}</span>
                        <div>
                          <h3>{step.title}</h3>
                          <p>{step.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </article>
                <div className="stage" aria-hidden="true">
                  <div className="world">
                    <div
                      className={`flow-panel diagram-${i}${chapter.kind === "build" ? " development-panel" : ""}`}
                    >
                      {chapter.kind === "build" ? (
                        chapter.panel ?? <DevelopmentPanel chapter={chapter} />
                      ) : (
                        <WorkflowPanel chapter={chapter} />
                      )}
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>
          <nav className="chapter-nav" aria-label={content.navLabel}>
            {chapters.map((chapter, i) => (
              <button type="button" aria-controls={`${instanceId}-flow-${i}`} key={chapter.name} onClick={() => scrollToPosition(i, "smooth")}>
                {chapter.name}
                <i />
              </button>
            ))}
          </nav>
          <div className="experience-footer">
            <span className="scroll-hint">
              {content.footer.scrollHint} <b aria-hidden="true">↓</b>
            </span>
          </div>
          </div>
        </div>
      </section>
    </div>
  );
}

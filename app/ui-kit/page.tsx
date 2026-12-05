import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/site";
import { componentNotes, uiCount, uiGroups } from "@/lib/ui-kit";

export const metadata: Metadata = { title: "UI kit", description: "Explore the 47 Go template components included with Gox." };

function Preview({ name }: { name: string }) {
  if (["button", "modal_shell", "swal_modal", "dropdown", "popover"].includes(name)) return <div className="kit-preview-row"><span className="kit-button">Continue →</span><span className="kit-button-outline">More</span></div>;
  if (["field", "password_input", "textarea", "select", "input_group", "combobox", "multi_select", "dropzone", "form_error"].includes(name)) return <div className="kit-form-preview"><span>{name.includes("password") ? "Password" : "Your input"}</span><div>{name === "form_error" ? "Please check this field" : name === "dropzone" ? "↑ Drop a file here" : "Type something here"}</div></div>;
  if (["checkbox", "radio_group", "segmented", "theme_toggle", "slider"].includes(name)) return <div className="kit-choice-preview"><span className="kit-check">✓</span><span>Selected option</span><span className="kit-choice-line" /></div>;
  if (["badge", "status_badge", "priority_badge", "alert", "toast", "progress", "skeleton", "empty_state"].includes(name)) return <div className="kit-preview-row"><span className="kit-badge">● Active</span><span className="kit-muted-chip">Ready</span></div>;
  if (["avatar", "avatar_group", "comment_card", "timeline_item", "list_item", "file_item"].includes(name)) return <div className="kit-list-preview"><span className="kit-avatar">G</span><span><strong>Gox example</strong><small>Supporting details</small></span></div>;
  if (["table_kit", "sort_header", "filter_bar", "pagination", "bar_list", "stat_card"].includes(name)) return <div className="kit-data-preview"><span className="kit-data-num">2,480</span><span className="kit-mini-bars"><i /><i /><i /><i /></span></div>;
  if (["tabs", "steps", "breadcrumbs", "accordion"].includes(name)) return <div className="kit-preview-row"><span className="kit-active-tab">Overview</span><span className="kit-muted-tab">Details</span></div>;
  return <div className="kit-generic-preview"><span>✦</span><span>Built for your interface</span></div>;
}

export default function UIKit() {
  return <main className="kit-page"><section className="kit-hero"><div className="container"><span className="section-kicker">GO TEMPLATE COMPONENTS</span><h1>A kit for the<br /><em>whole interface.</em></h1><p>{uiCount} reusable components in the Go application. Shared tokens and accessible patterns give every new feature the same visual language.</p><div className="kit-hero-actions"><Link className="button button-primary" href="/docs/views-and-htmx">How components work <Arrow /></Link><a href="https://github.com/milanz247/go-framwork-milan/tree/main/resources/views/components/ui" target="_blank" rel="noreferrer">View template source ↗</a></div></div></section><div className="container kit-content"><nav className="kit-jump" aria-label="UI kit categories"><span>JUMP TO</span>{uiGroups.map((group) => <a key={group.title} href={`#${group.title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`}>{group.title}</a>)}</nav><p className="kit-note">These are visual previews for the documentation site. The working Go template components and their interactive demos live in the application at <code>/dev/ui-kit</code> (development, after sign-in).</p>{uiGroups.map((group, groupIndex) => <section className="kit-group" id={group.title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")} key={group.title}><div className="kit-group-head"><span>0{groupIndex + 1} / COMPONENTS</span><h2>{group.title}</h2><p>{group.note}</p></div><div className="kit-grid">{group.items.map((name) => <article className="kit-card" key={name}><div className="kit-card-preview"><Preview name={name} /></div><div className="kit-card-detail"><span className="kit-component-label">UI / {name.replaceAll("_", " ")}</span><h3>{name.replaceAll("_", " ")}</h3><p>{componentNotes[name]}</p><code>{`{{template "ui/${name}" ...}}`}</code></div></article>)}</div></section>)}</div></main>;
}

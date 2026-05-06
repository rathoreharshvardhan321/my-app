"use client";

import { useEffect, useState } from "react";

function parseFacultyText(value) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [name = "", role = "", speciality = ""] = line.split("|").map((part) => part.trim());
      return { name, role, speciality };
    })
    .filter((entry) => entry.name);
}

function stringifyFacultyText(items = []) {
  return items.map((item) => `${item.name || ""} | ${item.role || ""} | ${item.speciality || ""}`).join("\n");
}

function parseCourseFacultyText(value) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [level = "", subjects = "", faculty = ""] = line.split("|").map((part) => part.trim());
      return { level, subjects, faculty };
    })
    .filter((entry) => entry.level);
}

function stringifyCourseFacultyText(items = []) {
  return items
    .map((item) => `${item.level || ""} | ${item.subjects || ""} | ${item.faculty || ""}`)
    .join("\n");
}

function parseCoursesText(value) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split("|").map((part) => part.trim());
      const [
        id = "",
        title = "",
        duration = "",
        badge = "",
        suffix = "",
        note = "",
        blurb = "",
        accent = "",
      ] = parts;
      return {
        id,
        title,
        duration,
        blurb,
        accent: accent || "from-emerald-400/20 to-cyan-500/20",
        pricing: {
          badge,
          suffix,
          note,
        },
      };
    })
    .filter((course) => course.id && course.title);
}

function stringifyCoursesText(items = []) {
  return items
    .map((course) =>
      [
        course.id || "",
        course.title || "",
        course.duration || "",
        course.pricing?.badge || "",
        course.pricing?.suffix || "",
        course.pricing?.note || "",
        course.blurb || "",
        course.accent || "",
      ].join(" | ")
    )
    .join("\n");
}

export default function AdminSiteEditor() {
  const [json, setJson] = useState("");
  const [dataObj, setDataObj] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");
  const [quick, setQuick] = useState({
    email: "",
    instagramHandle: "",
    facultyText: "",
    courseFacultyText: "",
    libraryTitle: "",
    librarySubtitle: "",
    libraryDescription: "",
    libraryFeaturesText: "",
    libraryCtaText: "",
    libraryCtaHref: "/contact",
    coursesText: "",
  });

  function hydrateQuickFromData(data) {
    const site = data?.site || {};
    const library = site.library || {};
    setQuick({
      email: site.email || "",
      instagramHandle: site.instagramHandle || "",
      facultyText: stringifyFacultyText(site.faculty || []),
      courseFacultyText: stringifyCourseFacultyText(site.courseFaculty || []),
      libraryTitle: library.title || "",
      librarySubtitle: library.subtitle || "",
      libraryDescription: library.description || "",
      libraryFeaturesText: (library.features || []).join("\n"),
      libraryCtaText: library.ctaText || "",
      libraryCtaHref: library.ctaHref || "/contact",
      coursesText: stringifyCoursesText(data?.courses || []),
    });
  }

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/admin/site");
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Could not load site data");
        setDataObj(data);
        setJson(JSON.stringify(data, null, 2));
        hydrateQuickFromData(data);
      } catch (e) {
        setStatus(e.message || "Failed to load");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  function updateData(nextData) {
    setDataObj(nextData);
    setJson(JSON.stringify(nextData, null, 2));
  }

  function applyQuickToData() {
    if (!dataObj?.site) {
      setStatus("Load valid JSON first, then use Quick Editor.");
      return;
    }

    const nextData = {
      ...dataObj,
      courses: parseCoursesText(quick.coursesText),
      site: {
        ...dataObj.site,
        email: quick.email.trim(),
        instagramHandle: quick.instagramHandle.trim(),
        instagramUrl: quick.instagramHandle.trim()
          ? `https://instagram.com/${quick.instagramHandle.trim()}`
          : "",
        faculty: parseFacultyText(quick.facultyText),
        courseFaculty: parseCourseFacultyText(quick.courseFacultyText),
        library: {
          ...(dataObj.site.library || {}),
          title: quick.libraryTitle.trim(),
          subtitle: quick.librarySubtitle.trim(),
          description: quick.libraryDescription.trim(),
          features: quick.libraryFeaturesText
            .split("\n")
            .map((line) => line.trim())
            .filter(Boolean),
          ctaText: quick.libraryCtaText.trim(),
          ctaHref: quick.libraryCtaHref.trim() || "/contact",
        },
      },
    };

    updateData(nextData);
    setStatus("Quick fields applied to JSON. Click Save JSON to publish.");
  }

  function onJsonChange(value) {
    setJson(value);
    try {
      const parsed = JSON.parse(value);
      setDataObj(parsed);
      hydrateQuickFromData(parsed);
    } catch {
      // Keep editing experience smooth while JSON is temporarily invalid.
    }
  }

  async function onSave() {
    setStatus("");
    setSaving(true);
    try {
      const parsed = dataObj || JSON.parse(json);
      const res = await fetch("/api/admin/site", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Save failed");
      setStatus("Saved. Site data updated.");
    } catch (e) {
      setStatus(e.message || "Invalid JSON");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <h2 className="font-display text-xl font-bold text-slate-900">Site Content Editor</h2>
      <p className="mt-2 text-sm text-slate-600">
        Edit homepage/content JSON and save. Changes are revalidated automatically.
      </p>
      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <h3 className="font-display text-base font-bold text-slate-900">Quick Editor (no JSON needed)</h3>
        <p className="mt-1 text-xs text-slate-600">
          Use <code>Name | Role | Speciality</code> format for faculty lines and{" "}
          <code>Class | Subjects | Faculty</code> for class-wise mapping.
          <br />
          For courses use:
          {" "}
          <code>id | title | duration | price badge | price suffix | price note | blurb | accent</code>
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            Email
            <input
              value={quick.email}
              onChange={(e) => setQuick((prev) => ({ ...prev, email: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Instagram Handle
            <input
              value={quick.instagramHandle}
              onChange={(e) => setQuick((prev) => ({ ...prev, instagramHandle: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
              placeholder="sankalpacademy35"
            />
          </label>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            Faculty (one per line)
            <textarea
              value={quick.facultyText}
              onChange={(e) => setQuick((prev) => ({ ...prev, facultyText: e.target.value }))}
              className="mt-1 h-40 w-full rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Class-wise Faculty Mapping (one per line)
            <textarea
              value={quick.courseFacultyText}
              onChange={(e) => setQuick((prev) => ({ ...prev, courseFacultyText: e.target.value }))}
              className="mt-1 h-40 w-full rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs"
            />
          </label>
        </div>

        <div className="mt-4">
          <label className="text-sm font-medium text-slate-700">
            Courses (one per line)
            <textarea
              value={quick.coursesText}
              onChange={(e) => setQuick((prev) => ({ ...prev, coursesText: e.target.value }))}
              className="mt-1 h-44 w-full rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs"
            />
          </label>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            Library Title
            <input
              value={quick.libraryTitle}
              onChange={(e) => setQuick((prev) => ({ ...prev, libraryTitle: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Library Subtitle
            <input
              value={quick.librarySubtitle}
              onChange={(e) => setQuick((prev) => ({ ...prev, librarySubtitle: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </label>
          <label className="sm:col-span-2 text-sm font-medium text-slate-700">
            Library Description
            <textarea
              value={quick.libraryDescription}
              onChange={(e) => setQuick((prev) => ({ ...prev, libraryDescription: e.target.value }))}
              className="mt-1 h-20 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm"
            />
          </label>
          <label className="sm:col-span-2 text-sm font-medium text-slate-700">
            Library Features (one per line)
            <textarea
              value={quick.libraryFeaturesText}
              onChange={(e) => setQuick((prev) => ({ ...prev, libraryFeaturesText: e.target.value }))}
              className="mt-1 h-24 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Library CTA Text
            <input
              value={quick.libraryCtaText}
              onChange={(e) => setQuick((prev) => ({ ...prev, libraryCtaText: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Library CTA Link
            <input
              value={quick.libraryCtaHref}
              onChange={(e) => setQuick((prev) => ({ ...prev, libraryCtaHref: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </label>
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={applyQuickToData}
            disabled={loading}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 disabled:opacity-60"
          >
            Apply Quick Editor to JSON
          </button>
        </div>
      </div>
      <textarea
        value={json}
        onChange={(e) => onJsonChange(e.target.value)}
        spellCheck={false}
        className="mt-4 h-[360px] w-full rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs text-slate-800 outline-none focus:border-red-300"
        disabled={loading}
      />
      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={onSave}
          disabled={loading || saving}
          className="rounded-lg bg-[#c23b2a] px-5 py-2 text-sm font-bold text-white disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save JSON"}
        </button>
        {status ? <p className="text-sm text-slate-600">{status}</p> : null}
      </div>
    </section>
  );
}

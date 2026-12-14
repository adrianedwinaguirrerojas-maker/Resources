"use client";

import Sidebar from "../components/Sidebar";
import "@resourcess/resources/dist/index.css";
import { TemplateGallery, UiTheme } from "@resourcess/resources";

export default function TemplatesPage() {
  return (
    <div className="layout">
      <Sidebar />

      <main className="content">
        {/* UiTheme es opcional: le da a la galería los colores de tu paleta */}
        <UiTheme palette="ocean" mode="light" fill style={{ padding: 28, borderRadius: 28 }}>
          <TemplateGallery previewBase="/templates" />
        </UiTheme>
      </main>
    </div>
  );
}

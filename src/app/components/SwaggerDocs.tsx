import { useEffect, useRef } from "react";
import { useLanguage } from "../i18n";

declare global {
  interface Window {
    SwaggerUIBundle?: (config: Record<string, unknown>) => unknown;
  }
}

const SWAGGER_CSS_ID = "swagger-ui-css";
const SWAGGER_SCRIPT_ID = "swagger-ui-script";
const SWAGGER_CSS_URL = "https://unpkg.com/swagger-ui-dist@5/swagger-ui.css";
const SWAGGER_SCRIPT_URL = "https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js";
const SPEC_URL = "/openapi.yaml";

function loadSwaggerCss() {
  if (document.getElementById(SWAGGER_CSS_ID)) return;

  const link = document.createElement("link");
  link.id = SWAGGER_CSS_ID;
  link.rel = "stylesheet";
  link.href = SWAGGER_CSS_URL;
  document.head.appendChild(link);
}

function loadSwaggerScript() {
  return new Promise<void>((resolve, reject) => {
    if (window.SwaggerUIBundle) {
      resolve();
      return;
    }

    const existing = document.getElementById(SWAGGER_SCRIPT_ID) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Failed to load Swagger UI")), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.id = SWAGGER_SCRIPT_ID;
    script.src = SWAGGER_SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Swagger UI"));
    document.body.appendChild(script);
  });
}

export default function SwaggerDocs() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;

    loadSwaggerCss();

    loadSwaggerScript()
      .then(() => {
        if (cancelled || !containerRef.current || !window.SwaggerUIBundle) return;

        containerRef.current.innerHTML = "";
        window.SwaggerUIBundle({
          url: SPEC_URL,
          domNode: containerRef.current,
          deepLinking: true,
          persistAuthorization: true,
          docExpansion: "list",
          defaultModelsExpandDepth: 1,
        });
      })
      .catch(() => {
        if (!containerRef.current) return;
        containerRef.current.innerHTML = `<div style="padding: 24px; border: 2px solid #d4d4d4; background: white;">${t(
          "Swagger UI를 불러오지 못했습니다. 네트워크 연결을 확인해주세요.",
          "Failed to load Swagger UI. Please check your network connection.",
        )}</div>`;
      });

    return () => {
      cancelled = true;
    };
  }, [t]);

  return (
    <div className="min-h-screen bg-neutral-50 p-6">
      <div className="mb-4">
        <h1 className="text-3xl font-bold text-neutral-900">{t("API 명세서", "API Documentation")}</h1>
        <p className="mt-1 text-sm text-neutral-600">
          {t("현재 openapi.yml 기준 Swagger UI 문서입니다.", "Swagger UI generated from the current openapi.yml.")}
        </p>
      </div>
      <div ref={containerRef} className="rounded border-2 border-neutral-300 bg-white" />
    </div>
  );
}

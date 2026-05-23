import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, Check, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card, SectionTitle, Badge } from "@/components/ui-bits";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/support")({
  component: SupportPage,
});

function SupportPage() {
  const { t } = useI18n();
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <AppShell>
      <SectionTitle title={t("mental_title")} subtitle={t("mental_sub")} />

      <div className="mx-auto max-w-2xl">
        <Card>
          {sent ? (
            <div className="py-6 text-center">
              <div className="mx-auto grid size-14 place-items-center rounded-full bg-success/15 text-success">
                <Check className="size-7" />
              </div>
              <h3 className="mt-4 font-display text-xl text-foreground">{t("sent")}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t("sent_desc")}</p>
              <button
                onClick={() => { setSent(false); setMsg(""); }}
                className="mt-5 rounded-full border border-border px-4 py-2 text-sm hover:bg-muted"
              >
                {t("open_ticket")}
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <div className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Lock className="size-4" />
                </div>
                <div>
                  <div className="font-display text-base font-semibold text-foreground">
                    {t("open_ticket")}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <ShieldCheck className="size-3" /> {t("secured")}
                  </div>
                </div>
              </div>

              <textarea
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                rows={6}
                placeholder={t("your_message")}
                className="mt-4 w-full resize-none rounded-lg border border-input bg-background p-3 text-sm outline-none focus:border-primary"
              />

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Badge tone="success">Anonymous</Badge>
                  <Badge>Counsellor reply &lt; 24h</Badge>
                </div>
                <button
                  disabled={!msg.trim()}
                  onClick={() => setSent(true)}
                  className="rounded-full bg-gradient-emerald px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-emerald disabled:opacity-40"
                >
                  {t("send")}
                </button>
              </div>
            </>
          )}
        </Card>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            { k: "Field-level AES-256", v: "encryption" },
            { k: "Full audit trail", v: "FHIR R4" },
            { k: "Step-up auth", v: "Keycloak" },
          ].map((x) => (
            <Card key={x.k} className="text-center">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">{x.v}</div>
              <div className="mt-1 text-sm font-medium text-foreground">{x.k}</div>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

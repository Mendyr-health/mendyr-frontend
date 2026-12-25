'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  Languages,
  Loader2,
  MessageSquare,
  Pill,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Upload,
} from 'lucide-react';
import { apiFetch, apiUrl } from '@/lib/api-client';
import { cn } from '@mendyr/shared-utils';

type Lang = 'en' | 'hi';
type Tab = 'reports' | 'triage';

interface MedicalDoc {
  id: string;
  document_type: string;
  title: string | null;
  content_type: string;
  size_bytes: number;
  view_url: string;
  created_at: string;
}

interface ExtractedMedication {
  name: string;
  strength?: string | null;
  frequency?: string | null;
  duration?: string | null;
  instructions?: string | null;
}

interface ExtractedLabValue {
  name: string;
  value: string;
  unit?: string | null;
  reference_range?: string | null;
  is_abnormal: boolean;
  severity: string;
}

interface NurseBrief {
  summary: string;
  alerts: string[];
  active_medications: string[];
  abnormal_labs: string[];
  watch_outs: string[];
}

interface DocumentInsights {
  document_id: string;
  status: 'pending' | 'processing' | 'ready' | 'failed';
  language: Lang;
  family_summary: string | null;
  questions_for_doctor: string[];
  medications: ExtractedMedication[];
  allergies: string[];
  lab_values: ExtractedLabValue[];
  nurse_brief: NurseBrief | null;
  error_message: string | null;
  disclaimer: string;
  is_mock: boolean;
}

interface AskResponse {
  answer: string;
  language: Lang;
  grounded: boolean;
  cited_documents: Array<{ document_id: string; title: string; document_type: string }>;
  disclaimer: string;
  is_mock: boolean;
}

interface TriageResult {
  session_id: string;
  recommendation: {
    recommended_professional_type: string;
    recommended_service_ids: string[];
    urgency: 'routine' | 'soon' | 'emergency';
    suggested_visits: number;
    schedule_summary: string;
    preferred_languages: string[];
    reasoning_summary: string;
    red_flag_warning?: string | null;
  };
  recommended_services: Array<{
    id: string;
    name: string;
    base_price?: number;
    duration_minutes?: number;
  }>;
  matched_professionals: Array<{
    professional_id: string;
    full_name: string;
    professional_type: string;
    years_of_experience: number;
    average_rating: number;
    total_visits_completed: number;
    distance_km: number | null;
    languages_spoken: string[];
    digilocker_verified: boolean;
    match_score: number;
    match_reasons: string[];
  }>;
  is_mock: boolean;
  disclaimer: string;
}

const TRIAGE_EXAMPLES = [
  'My father just got discharged after knee replacement surgery and needs help walking.',
  'My elderly bedridden mother needs daily attendant care and feeding support.',
  'Need a nurse at home for post-op dressing and IV antibiotics.',
];

function unwrap<T>(payload: { success?: boolean; data?: T; error?: { message?: string } } | T): T {
  if (payload && typeof payload === 'object' && 'data' in payload) {
    return (payload as { data: T }).data;
  }
  return payload as T;
}

function humanize(value: string): string {
  return value.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function PatientAiCareHub() {
  const [tab, setTab] = useState<Tab>('reports');
  const [lang, setLang] = useState<Lang>('en');

  // Documents & Report Explainer state
  const [docs, setDocs] = useState<MedicalDoc[]>([]);
  const [docsLoading, setDocsLoading] = useState(false);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [insights, setInsights] = useState<DocumentInsights | null>(null);
  const [insightsLoading, setInsightsLoading] = useState(false);
  const [uploadType, setUploadType] = useState('lab_report');
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  // Grounded Q&A state
  const [question, setQuestion] = useState('');
  const [asking, setAsking] = useState(false);
  const [askResult, setAskResult] = useState<AskResponse | null>(null);

  // Care-Plan Triage state
  const [triageText, setTriageText] = useState('');
  const [triageBusy, setTriageBusy] = useState(false);
  const [triageResult, setTriageResult] = useState<TriageResult | null>(null);

  const loadDocuments = useCallback(async () => {
    setDocsLoading(true);
    setError('');
    try {
      const res = await apiFetch('/api/v1/medical-documents');
      const json = await res.json();
      if (!res.ok || json.success === false) {
        throw new Error(json.error?.message || 'Sign in to view your uploaded reports.');
      }
      const list = unwrap<MedicalDoc[]>(json) || [];
      setDocs(list);
      if (list.length > 0 && !selectedDocId) {
        setSelectedDocId(list[0].id);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to load medical documents.');
    } finally {
      setDocsLoading(false);
    }
  }, [selectedDocId]);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  const fetchInsights = useCallback(
    async (docId: string, targetLang: Lang, analyzeNow = false) => {
      setInsightsLoading(true);
      setError('');
      try {
        const path = analyzeNow
          ? `/api/v1/medical-documents/${docId}/analyze?lang=${targetLang}`
          : `/api/v1/medical-documents/${docId}/insights?lang=${targetLang}`;
        const res = await apiFetch(path, { method: analyzeNow ? 'POST' : 'GET' });
        const json = await res.json();
        if (!res.ok || json.success === false) {
          throw new Error(json.error?.message || 'Could not load report insights.');
        }
        setInsights(unwrap<DocumentInsights>(json));
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to analyze document.');
      } finally {
        setInsightsLoading(false);
      }
    },
    [],
  );

  // Refetch cached explanation when user toggles EN / HI
  const handleLangChange = (nextLang: Lang) => {
    setLang(nextLang);
    if (selectedDocId && insights?.status === 'ready') {
      fetchInsights(selectedDocId, nextLang, false);
    }
  };

  const handleUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const contentType = file.type || 'application/pdf';
      const urlRes = await apiFetch('/api/v1/medical-documents/upload-url', {
        method: 'POST',
        body: JSON.stringify({ content_type: contentType, size_bytes: file.size }),
      });
      const urlJson = await urlRes.json();
      if (!urlRes.ok || urlJson.success === false) {
        throw new Error(urlJson.error?.message || 'Failed to prepare upload.');
      }
      const { upload_url, file_key, headers } = unwrap<{
        upload_url: string;
        file_key: string;
        headers?: Record<string, string>;
      }>(urlJson);

      const isRelative = upload_url.startsWith('/');
      const putRes = await fetch(isRelative ? apiUrl(upload_url) : upload_url, {
        method: 'PUT',
        credentials: isRelative ? 'include' : 'omit',
        headers: headers || { 'Content-Type': contentType },
        body: file,
      });
      if (!putRes.ok) {
        throw new Error('File upload failed. Please try again.');
      }

      const recRes = await apiFetch('/api/v1/medical-documents', {
        method: 'POST',
        body: JSON.stringify({
          file_key,
          document_type: uploadType,
          title: uploadTitle.trim() || file.name.slice(0, 120),
        }),
      });
      const recJson = await recRes.json();
      if (!recRes.ok || recJson.success === false) {
        throw new Error(recJson.error?.message || 'Could not save uploaded document.');
      }
      const created = unwrap<MedicalDoc>(recJson);
      setDocs((prev) => [created, ...prev]);
      setSelectedDocId(created.id);
      setUploadTitle('');
      await fetchInsights(created.id, lang, true);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim().length < 3) return;
    setAsking(true);
    setError('');
    try {
      const res = await apiFetch('/api/v1/medical-documents/ask', {
        method: 'POST',
        body: JSON.stringify({
          question: question.trim(),
          document_ids: selectedDocId ? [selectedDocId] : undefined,
          language: lang,
        }),
      });
      const json = await res.json();
      if (!res.ok || json.success === false) {
        throw new Error(json.error?.message || 'Unable to answer right now.');
      }
      setAskResult(unwrap<AskResponse>(json));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Question failed.');
    } finally {
      setAsking(false);
    }
  };

  const handleTriage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (triageText.trim().length < 5) return;
    setTriageBusy(true);
    setError('');
    try {
      const res = await apiFetch('/api/v1/ai/triage', {
        method: 'POST',
        body: JSON.stringify({
          text: triageText.trim(),
          language: lang,
        }),
      });
      const json = await res.json();
      if (!res.ok || json.success === false) {
        throw new Error(json.error?.message || 'Unable to build care plan right now.');
      }
      setTriageResult(unwrap<TriageResult>(json));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Care-plan triage failed.');
    } finally {
      setTriageBusy(false);
    }
  };

  return (
    <div className="space-y-6 pt-8 lg:pt-0">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-primary inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="h-3.5 w-3.5" /> Mendyr AI Care Assistant
          </div>
          <h1 className="font-outfit text-foreground mt-1 text-2xl font-bold md:text-3xl">
            Understand reports &amp; find the right care
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Simple-language explanations for families, pre-visit briefs for nurses, and smart care
            matching.
          </p>
        </div>

        {/* Language Toggle */}
        <div className="border-border bg-card inline-flex items-center gap-1 self-start rounded-xl border p-1 sm:self-auto">
          <Languages className="text-muted-foreground mx-2 h-4 w-4" />
          {(['en', 'hi'] as Lang[]).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => handleLangChange(code)}
              className={cn(
                'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                lang === code
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {code === 'en' ? 'English' : 'हिंदी'}
            </button>
          ))}
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="border-border bg-muted/40 inline-flex rounded-xl border p-1">
        <button
          type="button"
          onClick={() => setTab('reports')}
          className={cn(
            'inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors',
            tab === 'reports'
              ? 'bg-card text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          <FileText className="h-4 w-4" /> Report Explainer &amp; Q&amp;A
        </button>
        <button
          type="button"
          onClick={() => setTab('triage')}
          className={cn(
            'inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors',
            tab === 'triage'
              ? 'bg-card text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          <Stethoscope className="h-4 w-4" /> Care-Plan Finder
        </button>
      </div>

      {error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-700 dark:text-amber-300">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {tab === 'reports' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left column: Upload & Report list */}
          <div className="space-y-4">
            <div className="border-border bg-card rounded-2xl border p-5">
              <h2 className="text-foreground flex items-center gap-2 text-base font-semibold">
                <Upload className="text-primary h-4 w-4" /> Upload a report or prescription
              </h2>
              <p className="text-muted-foreground mt-1 text-xs">
                PDF, JPG, or PNG. We extract meds, allergies, and explain findings in simple words.
              </p>

              <div className="mt-4 space-y-3">
                <select
                  value={uploadType}
                  onChange={(e) => setUploadType(e.target.value)}
                  className="border-border bg-background text-foreground w-full rounded-lg border px-3 py-2 text-sm"
                >
                  <option value="lab_report">Lab Report</option>
                  <option value="prescription">Prescription</option>
                  <option value="referral">Referral / Discharge Summary</option>
                  <option value="other">Other Medical Document</option>
                </select>
                <input
                  type="text"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  placeholder="Optional title (e.g. Father's Blood Test)"
                  className="border-border bg-background text-foreground w-full rounded-lg border px-3 py-2 text-sm"
                />
                <label className="bg-primary text-primary-foreground hover:bg-primary/90 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors">
                  {uploading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Uploading &amp; Analyzing...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4" /> Choose file &amp; analyze
                    </>
                  )}
                  <input
                    type="file"
                    accept="application/pdf,image/jpeg,image/png,image/webp"
                    className="hidden"
                    disabled={uploading}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      e.target.value = '';
                      handleUpload(f);
                    }}
                  />
                </label>
              </div>
            </div>

            <div className="border-border bg-card rounded-2xl border p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-foreground text-base font-semibold">Your documents</h2>
                {docsLoading && <Loader2 className="text-muted-foreground h-4 w-4 animate-spin" />}
              </div>
              {docs.length === 0 ? (
                <p className="text-muted-foreground mt-3 text-sm">
                  No documents uploaded yet. Upload a prescription or lab report above to get an
                  instant explanation.
                </p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {docs.map((doc) => {
                    const active = selectedDocId === doc.id;
                    return (
                      <li key={doc.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedDocId(doc.id);
                            fetchInsights(doc.id, lang, false);
                          }}
                          className={cn(
                            'w-full rounded-xl border p-3 text-left transition-colors',
                            active
                              ? 'border-primary bg-primary/10'
                              : 'border-border hover:border-primary/40',
                          )}
                        >
                          <p className="text-foreground truncate text-sm font-semibold">
                            {doc.title || humanize(doc.document_type)}
                          </p>
                          <p className="text-muted-foreground mt-0.5 text-xs">
                            {humanize(doc.document_type)} ·{' '}
                            {new Date(doc.created_at).toLocaleDateString()}
                          </p>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>

          {/* Right column: Simple-Language Summary + Grounded Q&A */}
          <div className="space-y-6 lg:col-span-2">
            <div className="border-border bg-card rounded-2xl border p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-foreground flex items-center gap-2 text-lg font-semibold">
                  <Sparkles className="text-primary h-5 w-5" /> Simple-language report explanation
                </h2>
                {selectedDocId && (
                  <button
                    type="button"
                    disabled={insightsLoading}
                    onClick={() => fetchInsights(selectedDocId, lang, true)}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold disabled:opacity-60"
                  >
                    {insightsLoading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5" />
                    )}
                    {insights?.status === 'ready' ? 'Refresh explanation' : 'Explain this report'}
                  </button>
                )}
              </div>

              {!selectedDocId ? (
                <p className="text-muted-foreground mt-4 text-sm">
                  Select or upload a report to see a plain-language family summary, active
                  medicines, abnormal values, and questions to ask your doctor.
                </p>
              ) : insightsLoading ? (
                <div className="text-muted-foreground flex items-center gap-2 py-8 text-sm">
                  <Loader2 className="h-4 w-4 animate-spin" /> Analyzing your document...
                </div>
              ) : !insights || insights.status !== 'ready' ? (
                <div className="border-border bg-muted/30 mt-4 rounded-xl border p-4 text-sm">
                  <p className="text-foreground font-medium">
                    Status: {insights ? humanize(insights.status) : 'Not analyzed yet'}
                  </p>
                  <p className="text-muted-foreground mt-1">
                    Click &ldquo;Explain this report&rdquo; to generate an instant summary in{' '}
                    {lang === 'hi' ? 'Hindi' : 'English'}.
                  </p>
                </div>
              ) : (
                <div className="mt-5 space-y-5">
                  {insights.is_mock && (
                    <span className="inline-block rounded-full bg-amber-500/15 px-3 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                      Sample output (mock mode — add a paid GEMINI_API_KEY for live analysis)
                    </span>
                  )}

                  {/* Plain-language family summary */}
                  <div className="border-primary/25 bg-primary/5 rounded-xl border p-4">
                    <p className="text-primary text-xs font-bold tracking-wider uppercase">
                      {lang === 'hi' ? 'परिवार के लिए सरल सारांश' : 'In simple words'}
                    </p>
                    <p className="text-foreground mt-2 text-sm leading-relaxed">
                      {insights.family_summary}
                    </p>
                  </div>

                  {/* Allergies */}
                  {insights.allergies.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-rose-600 uppercase">
                        Allergies:
                      </span>
                      {insights.allergies.map((allergy) => (
                        <span
                          key={allergy}
                          className="rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-600"
                        >
                          {allergy}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Medications */}
                  {insights.medications.length > 0 && (
                    <div>
                      <h3 className="text-foreground mb-2 flex items-center gap-1.5 text-sm font-semibold">
                        <Pill className="text-primary h-4 w-4" /> Medicines mentioned
                      </h3>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {insights.medications.map((med, idx) => (
                          <div
                            key={`${med.name}-${idx}`}
                            className="border-border bg-muted/20 rounded-xl border p-3"
                          >
                            <p className="text-foreground text-sm font-semibold">
                              {med.name}{' '}
                              {med.strength && (
                                <span className="text-muted-foreground font-normal">
                                  {med.strength}
                                </span>
                              )}
                            </p>
                            <p className="text-muted-foreground mt-0.5 text-xs">
                              {[med.frequency, med.instructions].filter(Boolean).join(' · ') ||
                                'Follow doctor advice'}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Lab values */}
                  {insights.lab_values.length > 0 && (
                    <div>
                      <h3 className="text-foreground mb-2 text-sm font-semibold">Key lab values</h3>
                      <div className="border-border divide-border divide-y overflow-hidden rounded-xl border">
                        {insights.lab_values.map((lab, idx) => (
                          <div
                            key={`${lab.name}-${idx}`}
                            className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-sm"
                          >
                            <div>
                              <span className="text-foreground font-medium">{lab.name}</span>
                              {lab.reference_range && (
                                <span className="text-muted-foreground ml-2 text-xs">
                                  (Normal: {lab.reference_range})
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-foreground font-semibold">
                                {lab.value} {lab.unit || ''}
                              </span>
                              <span
                                className={cn(
                                  'rounded-full px-2 py-0.5 text-[11px] font-semibold',
                                  lab.is_abnormal
                                    ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                    : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
                                )}
                              >
                                {lab.is_abnormal ? 'Needs attention' : 'Normal'}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Questions to ask doctor */}
                  {insights.questions_for_doctor.length > 0 && (
                    <div className="border-border bg-muted/20 rounded-xl border p-4">
                      <h3 className="text-foreground text-sm font-semibold">
                        {lang === 'hi' ? 'डॉक्टर से पूछने के सवाल' : 'Questions to ask your doctor'}
                      </h3>
                      <ul className="text-muted-foreground mt-2 list-disc space-y-1 pl-5 text-sm">
                        {insights.questions_for_doctor.map((q, i) => (
                          <li key={i}>{q}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <p className="text-muted-foreground text-xs">{insights.disclaimer}</p>
                </div>
              )}
            </div>

            {/* Grounded Q&A */}
            <div className="border-border bg-card rounded-2xl border p-6">
              <h2 className="text-foreground flex items-center gap-2 text-base font-semibold">
                <MessageSquare className="text-primary h-4 w-4" /> Ask a question about your reports
              </h2>
              <p className="text-muted-foreground mt-1 text-xs">
                Answers are grounded strictly in your uploaded reports (in{' '}
                {lang === 'hi' ? 'Hindi' : 'English'}).
              </p>

              <form onSubmit={handleAsk} className="mt-4 flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder={
                    lang === 'hi'
                      ? 'जैसे: क्या मेरी शुगर रिपोर्ट ज़्यादा है?'
                      : 'e.g. Is my HbA1c normal? Are any allergies listed?'
                  }
                  className="border-border bg-background text-foreground flex-1 rounded-xl border px-4 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  disabled={asking || question.trim().length < 3}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold disabled:opacity-60"
                >
                  {asking ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  Ask
                </button>
              </form>

              {askResult && (
                <div className="border-border bg-muted/20 mt-4 space-y-2 rounded-xl border p-4">
                  <p className="text-foreground text-sm leading-relaxed">{askResult.answer}</p>
                  {askResult.cited_documents.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {askResult.cited_documents.map((c) => (
                        <span
                          key={c.document_id}
                          className="border-border bg-card text-muted-foreground rounded-full border px-2.5 py-0.5 text-[11px]"
                        >
                          Source: {c.title}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="text-muted-foreground text-[11px]">{askResult.disclaimer}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Care-Plan Triage & Smart Matching Tab */
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="border-border bg-card rounded-2xl border p-6 lg:col-span-2">
            <h2 className="text-foreground flex items-center gap-2 text-lg font-semibold">
              <Stethoscope className="text-primary h-5 w-5" /> Tell us what care you need
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Not sure whether to book a nurse, physiotherapist, or caretaker? Describe the
              situation and we&apos;ll suggest a plan and rank verified pros near you.
            </p>

            <form onSubmit={handleTriage} className="mt-4 space-y-3">
              <textarea
                rows={4}
                value={triageText}
                onChange={(e) => setTriageText(e.target.value)}
                placeholder={
                  lang === 'hi'
                    ? 'जैसे: मेरे पिताजी की घुटने की सर्जरी हुई है और उन्हें घर पर फिजियोथेरेपी चाहिए...'
                    : 'e.g. My father just got discharged after knee replacement surgery...'
                }
                className="border-border bg-background text-foreground w-full rounded-xl border p-3 text-sm"
              />
              <div className="flex flex-wrap gap-2">
                {TRIAGE_EXAMPLES.map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => setTriageText(ex)}
                    className="border-border bg-muted/30 text-muted-foreground hover:text-foreground rounded-full border px-3 py-1 text-[11px] transition-colors"
                  >
                    {ex.slice(0, 42)}…
                  </button>
                ))}
              </div>
              <button
                type="submit"
                disabled={triageBusy || triageText.trim().length < 5}
                className="bg-primary text-primary-foreground hover:bg-primary/90 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold disabled:opacity-60"
              >
                {triageBusy ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Building care plan...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" /> Suggest care plan &amp; match pros
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="border-border bg-card rounded-2xl border p-6 lg:col-span-3">
            <h2 className="text-foreground text-lg font-semibold">Recommended care plan</h2>
            {!triageResult ? (
              <p className="text-muted-foreground mt-3 text-sm">
                Describe the patient&apos;s situation on the left to get an AI-recommended care
                bundle, visit schedule, urgency check, and ranked nearby professionals.
              </p>
            ) : (
              <div className="mt-4 space-y-5">
                {triageResult.is_mock && (
                  <span className="inline-block rounded-full bg-amber-500/15 px-3 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                    Sample output (mock mode)
                  </span>
                )}

                {triageResult.recommendation.urgency === 'emergency' && (
                  <div className="flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-rose-700 dark:text-rose-300">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
                    <div>
                      <p className="text-sm font-bold">Emergency warning</p>
                      <p className="mt-1 text-sm">
                        {triageResult.recommendation.red_flag_warning ||
                          'Please call emergency services (108/112) or visit the nearest hospital immediately.'}
                      </p>
                    </div>
                  </div>
                )}

                <div className="border-primary/25 bg-primary/5 grid grid-cols-1 gap-3 rounded-xl border p-4 sm:grid-cols-3">
                  <div>
                    <p className="text-muted-foreground text-xs">Recommended role</p>
                    <p className="text-foreground mt-0.5 font-bold">
                      {humanize(triageResult.recommendation.recommended_professional_type)}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Suggested visits</p>
                    <p className="text-foreground mt-0.5 font-bold">
                      {triageResult.recommendation.suggested_visits}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Urgency</p>
                    <p className="text-foreground mt-0.5 font-bold">
                      {humanize(triageResult.recommendation.urgency)}
                    </p>
                  </div>
                  <div className="sm:col-span-3">
                    <p className="text-foreground text-sm font-medium">
                      {triageResult.recommendation.schedule_summary}
                    </p>
                    <p className="text-muted-foreground mt-1 text-xs">
                      {triageResult.recommendation.reasoning_summary}
                    </p>
                  </div>
                </div>

                {triageResult.matched_professionals.length > 0 && (
                  <div>
                    <h3 className="text-foreground mb-2 text-sm font-semibold">
                      Top matched professionals
                    </h3>
                    <div className="space-y-2.5">
                      {triageResult.matched_professionals.map((pro) => (
                        <div
                          key={pro.professional_id}
                          className="border-border bg-muted/20 flex flex-col gap-2 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-foreground font-semibold">{pro.full_name}</span>
                              {pro.digilocker_verified && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                                  <ShieldCheck className="h-3 w-3" /> DigiLocker
                                </span>
                              )}
                            </div>
                            <p className="text-muted-foreground mt-0.5 text-xs">
                              {humanize(pro.professional_type)} · {pro.years_of_experience} yrs exp
                              · {pro.total_visits_completed} visits
                            </p>
                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                              {pro.match_reasons.map((reason) => (
                                <span
                                  key={reason}
                                  className="inline-flex items-center gap-1 rounded-full bg-card px-2 py-0.5 text-[11px] text-muted-foreground"
                                >
                                  <CheckCircle2 className="h-3 w-3 text-emerald-500" /> {reason}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
                            <span className="text-primary text-sm font-bold">
                              {Math.round(pro.match_score * 100)}% match
                            </span>
                            <span className="text-muted-foreground inline-flex items-center gap-1 text-xs">
                              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                              {pro.average_rating.toFixed(1)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <p className="text-muted-foreground text-xs">{triageResult.disclaimer}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

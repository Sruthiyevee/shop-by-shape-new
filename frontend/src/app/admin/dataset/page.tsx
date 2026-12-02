"use client";

import { useState, useEffect } from "react";
import {
  Database,
  Download,
  Key,
  ShieldCheck,
  Users,
  MousePointerClick,
  BarChart3,
  Palette,
  FileSpreadsheet,
  FileCode,
  RefreshCw,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getAdminDatasetStats, getDatasetExportUrl } from "@/lib/api";

export default function AdminDatasetPage() {
  const [adminKey, setAdminKey] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    const savedKey = sessionStorage.getItem("shop_by_shape_admin_key");
    if (savedKey) {
      setAdminKey(savedKey);
      fetchStats(savedKey);
    }
  }, []);

  const fetchStats = async (key: string) => {
    setLoading(true);
    setError("");
    try {
      const data = await getAdminDatasetStats(key);
      setStats(data);
      setIsAuthenticated(true);
      sessionStorage.setItem("shop_by_shape_admin_key", key);
    } catch (err: any) {
      setError(err.message || "Failed to authenticate or fetch dataset statistics.");
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminKey.trim()) return;
    fetchStats(adminKey.trim());
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAdminKey("");
    setStats(null);
    sessionStorage.removeItem("shop_by_shape_admin_key");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b-2 border-black/10 pb-6 pt-2">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF4D8D] text-white border-2 border-black text-[11px] font-black uppercase tracking-wider mb-3 shadow-[2px_2px_0px_0px_#111111]">
            <Database className="w-3.5 h-3.5" />
            <span>Anonymous Dataset &amp; Analytics Admin</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-black tracking-tight">
            Style Geometry &amp; Color Dataset
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
            Zero-PII anonymous records stored for machine learning, sizing trends, and conversion research.
          </p>
        </div>

        {isAuthenticated && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="neo-btn-white px-4 py-2 text-xs"
          >
            Lock Dashboard
          </Button>
        )}
      </div>

      {/* Authentication Gateway */}
      {!isAuthenticated ? (
        <div className="max-w-md mx-auto pt-4">
          <Card className="neo-card p-2 sm:p-4">
            <CardHeader className="text-center pb-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FFD83B] border-2 border-black text-black flex items-center justify-center mx-auto mb-3 shadow-[3px_3px_0px_0px_#111111]">
                <Key className="w-6 h-6" />
              </div>
              <CardTitle className="text-xl font-black text-black">Admin Authentication Required</CardTitle>
              <CardDescription className="text-xs text-slate-600 font-medium">
                Enter your{" "}
                <code className="bg-[#FAF8F3] border border-black px-1.5 py-0.5 rounded text-black font-mono font-bold">
                  ADMIN_API_KEY
                </code>{" "}
                to access the dataset and download exports.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Input
                    type="password"
                    placeholder="Enter Admin API Key..."
                    value={adminKey}
                    onChange={(e) => setAdminKey(e.target.value)}
                    className="rounded-xl border-2 border-black bg-[#FAF8F3] focus:bg-white py-5 font-semibold"
                    required
                  />
                  <p className="text-[11px] text-slate-500 font-medium">
                    Default key: <span className="font-mono font-bold text-black">shop-by-shape-admin-secret-2026</span>
                  </p>
                </div>

                {error && (
                  <div className="p-3 rounded-xl bg-[#FFE4EE] border-2 border-black text-black font-bold text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-[#FF4D8D]" />
                    <span>{error}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full py-6 neo-btn-yellow text-sm"
                  disabled={loading}
                >
                  {loading ? "Verifying..." : "Unlock Dataset"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      ) : (
        /* Authenticated Dashboard */
        <div className="space-y-8 animate-in fade-in duration-500">
          {/* Quick Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="neo-card-sm">
              <CardContent className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-slate-600 font-black uppercase tracking-wider">Profiles Stored</p>
                  <h3 className="text-3xl font-black text-black mt-1">{stats?.total_profiles || 0}</h3>
                  <span className="text-[11px] text-emerald-700 font-bold flex items-center gap-1 mt-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> 100% Anonymous
                  </span>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-[#FFD83B] border-2 border-black text-black flex items-center justify-center shadow-[2px_2px_0px_0px_#111111]">
                  <Users className="w-5 h-5" />
                </div>
              </CardContent>
            </Card>

            <Card className="neo-card-sm">
              <CardContent className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-slate-600 font-black uppercase tracking-wider">User Telemetry</p>
                  <h3 className="text-3xl font-black text-black mt-1">{stats?.total_interactions || 0}</h3>
                  <span className="text-[11px] text-slate-600 font-medium mt-1 block">
                    Clicks, views &amp; copies
                  </span>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-[#FF4D8D] border-2 border-black text-white flex items-center justify-center shadow-[2px_2px_0px_0px_#111111]">
                  <MousePointerClick className="w-5 h-5" />
                </div>
              </CardContent>
            </Card>

            <Card className="neo-card-sm">
              <CardContent className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-slate-600 font-black uppercase tracking-wider">Gender Split</p>
                  <div className="flex items-center gap-3 mt-1.5 text-sm font-black text-black">
                    <span>👩 {stats?.gender_distribution?.women || 0}</span>
                    <span>👨 {stats?.gender_distribution?.men || 0}</span>
                  </div>
                  <span className="text-[11px] text-slate-600 font-medium mt-1 block">Styling modes</span>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-[#2563EB] border-2 border-black text-white flex items-center justify-center shadow-[2px_2px_0px_0px_#111111]">
                  <BarChart3 className="w-5 h-5" />
                </div>
              </CardContent>
            </Card>

            <Card className="neo-card-sm">
              <CardContent className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-slate-600 font-black uppercase tracking-wider">Assessment Mode</p>
                  <div className="flex items-center gap-3 mt-1.5 text-sm font-black text-black">
                    <span>Quiz: {stats?.assessment_mode_distribution?.quiz || 0}</span>
                    <span>Tape: {stats?.assessment_mode_distribution?.measurements || 0}</span>
                  </div>
                  <span className="text-[11px] text-slate-600 font-medium mt-1 block">Intake methods</span>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-[#FAF8F3] border-2 border-black text-black flex items-center justify-center shadow-[2px_2px_0px_0px_#111111]">
                  <Database className="w-5 h-5" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Dataset Export Action Card */}
          <div className="bg-[#FFD83B] border-2 border-black rounded-3xl p-6 sm:p-8 text-black shadow-[6px_6px_0px_0px_#111111] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-white border-2 border-black text-black mb-2">
                <Download className="w-3.5 h-3.5" />
                <span>Export Anonymous Datasets</span>
              </div>
              <h3 className="text-2xl font-black">Ready for Data Science &amp; Retraining</h3>
              <p className="text-slate-800 text-xs sm:text-sm font-semibold mt-1 max-w-xl">
                Download all profile records, measurement ratios (WHR, CWR), and seasonal classifications formatted for Pandas, Excel, or NumPy.
              </p>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <a
                href={getDatasetExportUrl(adminKey, "csv")}
                download="shop_by_shape_dataset.csv"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="neo-btn-white flex items-center gap-2 py-6 px-6 text-sm">
                  <FileSpreadsheet className="w-5 h-5 text-emerald-700" />
                  <span>Download CSV</span>
                </Button>
              </a>

              <a
                href={getDatasetExportUrl(adminKey, "json")}
                download="shop_by_shape_dataset.json"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="neo-btn-white flex items-center gap-2 py-6 px-6 text-sm">
                  <FileCode className="w-5 h-5 text-[#FF4D8D]" />
                  <span>Download JSON</span>
                </Button>
              </a>
            </div>
          </div>

          {/* Distributions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Body Shape Breakdown */}
            <Card className="neo-card p-6 space-y-4">
              <div className="flex items-center justify-between border-b-2 border-black/10 pb-3">
                <h4 className="font-black text-black text-base flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-black" />
                  <span>Body Shape Distribution</span>
                </h4>
                <span className="text-xs text-slate-500 font-bold">Empirical Population</span>
              </div>

              {stats?.shape_distribution && Object.keys(stats.shape_distribution).length > 0 ? (
                <div className="space-y-3">
                  {Object.entries(stats.shape_distribution).map(([shape, count]: [string, any]) => {
                    const pct = Math.round((count / (stats.total_profiles || 1)) * 100);
                    return (
                      <div key={shape} className="space-y-1">
                        <div className="flex justify-between text-xs font-bold text-black">
                          <span>{shape}</span>
                          <span>
                            {count} ({pct}%)
                          </span>
                        </div>
                        <div className="w-full bg-[#F3F1EB] rounded-full h-3 border border-black overflow-hidden">
                          <div
                            className="bg-[#FFD83B] h-full border-r border-black transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-slate-500 font-medium py-6 text-center">
                  No shape profiles recorded yet. Complete an assessment to see data.
                </p>
              )}
            </Card>

            {/* Color Season Breakdown */}
            <Card className="neo-card p-6 space-y-4">
              <div className="flex items-center justify-between border-b-2 border-black/10 pb-3">
                <h4 className="font-black text-black text-base flex items-center gap-2">
                  <Palette className="w-4 h-4 text-[#FF4D8D]" />
                  <span>Color Season Harmony</span>
                </h4>
                <span className="text-xs text-slate-500 font-bold">Melanin Undertones</span>
              </div>

              {stats?.season_distribution && Object.keys(stats.season_distribution).length > 0 ? (
                <div className="space-y-3">
                  {Object.entries(stats.season_distribution).map(([season, count]: [string, any]) => {
                    const pct = Math.round((count / (stats.total_profiles || 1)) * 100);
                    return (
                      <div key={season} className="space-y-1">
                        <div className="flex justify-between text-xs font-bold text-black">
                          <span>{season}</span>
                          <span>
                            {count} ({pct}%)
                          </span>
                        </div>
                        <div className="w-full bg-[#F3F1EB] rounded-full h-3 border border-black overflow-hidden">
                          <div
                            className="bg-[#FF4D8D] h-full border-r border-black transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-slate-500 font-medium py-6 text-center">
                  No seasonal color data recorded yet.
                </p>
              )}
            </Card>
          </div>

          {/* Telemetry Actions */}
          <Card className="neo-card p-6 space-y-4">
            <div className="flex items-center justify-between border-b-2 border-black/10 pb-3">
              <h4 className="font-black text-black text-base flex items-center gap-2">
                <MousePointerClick className="w-4 h-4 text-[#2563EB]" />
                <span>User Engagement Actions</span>
              </h4>
              <Button
                variant="outline"
                size="sm"
                onClick={() => fetchStats(adminKey)}
                className="neo-btn-white text-xs px-3 py-1.5 flex items-center gap-1.5"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Refresh</span>
              </Button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-4 bg-[#FAF8F3] border-2 border-black rounded-2xl text-center shadow-[2px_2px_0px_0px_#111111]">
                <span className="text-[11px] text-slate-600 font-bold block">Results Viewed</span>
                <span className="text-2xl font-black text-black mt-1 block">
                  {stats?.event_type_distribution?.view_results || 0}
                </span>
              </div>
              <div className="p-4 bg-[#FAF8F3] border-2 border-black rounded-2xl text-center shadow-[2px_2px_0px_0px_#111111]">
                <span className="text-[11px] text-slate-600 font-bold block">Retailer Buy Clicks</span>
                <span className="text-2xl font-black text-black mt-1 block">
                  {stats?.event_type_distribution?.click_buy || 0}
                </span>
              </div>
              <div className="p-4 bg-[#FAF8F3] border-2 border-black rounded-2xl text-center shadow-[2px_2px_0px_0px_#111111]">
                <span className="text-[11px] text-slate-600 font-bold block">Links Copied</span>
                <span className="text-2xl font-black text-black mt-1 block">
                  {stats?.event_type_distribution?.copy_link || 0}
                </span>
              </div>
              <div className="p-4 bg-[#FAF8F3] border-2 border-black rounded-2xl text-center shadow-[2px_2px_0px_0px_#111111]">
                <span className="text-[11px] text-slate-600 font-bold block">Cut Suggestions Clicked</span>
                <span className="text-2xl font-black text-black mt-1 block">
                  {stats?.event_type_distribution?.click_cut || 0}
                </span>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

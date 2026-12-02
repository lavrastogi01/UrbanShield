import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FaExclamationTriangle } from "react-icons/fa";
import DashboardLayout from "../../components/layout/DashboardLayout";
import PrimaryButton from "../../components/ui/PrimaryButton";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import FormField from "../../components/ui/FormField";
import { inputClasses } from "../../components/ui/inputStyles";
import api from "../../services/api";
import cityGraph from "../../data/cityGraph";

const areaOptions = Object.values(cityGraph.nodes).map((node) => node.name);

const ReportIncident = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "ACCIDENT",
    priority: "LOW",
    areaName: "Sector 18",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await api.post("/incidents", formData);
      toast.success(res.data.message);
      navigate("/citizen/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create incident");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <PageHeader
        eyebrow="Citizen Portal"
        title="Report an Emergency"
        description="Provide accurate details so the nearest available unit can be dispatched to you as quickly as possible."
      />

      <Card className="mx-auto max-w-3xl animate-fade-in-up animate-delay-1">
        <form onSubmit={handleSubmit} className="space-y-6">
          <FormField label="Incident Title">
            <input
              type="text"
              name="title"
              placeholder="e.g. Major Road Accident"
              value={formData.title}
              onChange={handleChange}
              required
              className={inputClasses}
            />
          </FormField>

          <FormField label="Description" hint="Optional, but helpful for responders.">
            <textarea
              rows={5}
              name="description"
              placeholder="Describe what happened..."
              value={formData.description}
              onChange={handleChange}
              className={inputClasses}
            />
          </FormField>

          <div className="grid gap-6 md:grid-cols-2">
            <FormField label="Emergency Type">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {[
                  { value: "ACCIDENT", label: "Accident" },
                  { value: "FIRE", label: "Fire" },
                  { value: "MEDICAL", label: "Medical" },
                  { value: "CRIME", label: "Crime" },
                  { value: "INFRASTRUCTURE", label: "Infra" },
                ].map((opt) => {
                  const active = formData.type === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, type: opt.value })
                      }
                      className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                        active
                          ? "border-emerald-500 bg-emerald-50 text-emerald-700 ring-2 ring-emerald-500/20"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </FormField>

            <FormField label="Priority">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  { value: "LOW", label: "Low", activeClass: "border-slate-500 bg-slate-100 text-slate-800 ring-2 ring-slate-500/20" },
                  { value: "MEDIUM", label: "Medium", activeClass: "border-amber-500 bg-amber-50 text-amber-700 ring-2 ring-amber-500/20" },
                  { value: "HIGH", label: "High", activeClass: "border-orange-500 bg-orange-50 text-orange-700 ring-2 ring-orange-500/20" },
                  { value: "CRITICAL", label: "Critical", activeClass: "border-rose-500 bg-rose-50 text-rose-700 ring-2 ring-rose-500/20" },
                ].map((opt) => {
                  const active = formData.priority === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, priority: opt.value })
                      }
                      className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                        active
                          ? opt.activeClass
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </FormField>
          </div>

          <FormField label="Incident Location">
            <select
              name="areaName"
              value={formData.areaName}
              onChange={handleChange}
              className={`${inputClasses} appearance-none cursor-pointer`}
            >
              {areaOptions.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </FormField>

          <div className="pt-2">
            <PrimaryButton
              type="submit"
              disabled={loading}
              variant="danger"
              icon={FaExclamationTriangle}
            >
              {loading ? "Submitting..." : "Report Incident"}
            </PrimaryButton>
          </div>
        </form>
      </Card>
    </DashboardLayout>
  );
};

export default ReportIncident;

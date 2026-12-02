import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaPlusCircle,
  FaAmbulance,
  FaShieldAlt,
  FaFireExtinguisher,
  FaMapMarkerAlt,
  FaChevronDown,
} from "react-icons/fa";

import DashboardLayout from "../../components/layout/DashboardLayout";
import PrimaryButton from "../../components/ui/PrimaryButton";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import FormField from "../../components/ui/FormField";
import { inputClasses } from "../../components/ui/inputStyles";

import api from "../../services/api";
import cityGraph from "../../data/cityGraph";

const areaOptions = Object.values(cityGraph.nodes).map((node) => node.name);

const CreateUnit = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    unitName: "",
    email: "",
    password: "",
    unitType: "AMBULANCE",
    areaName: "Sector 18",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await api.post("/units", formData);
      toast.success(res.data.message);
      navigate("/admin/units");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create unit");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <PageHeader
        eyebrow="Command Center"
        title="Create Emergency Unit"
        description="Register a new emergency response unit and assign its initial deployment location."
      />

      <Card className="mx-auto max-w-3xl animate-fade-in-up animate-delay-1">
        <form onSubmit={handleSubmit} className="space-y-5">
          <FormField label="Unit Name">
            <input
              type="text"
              name="unitName"
              value={formData.unitName}
              onChange={handleChange}
              placeholder="e.g. Alpha Ambulance"
              required
              className={inputClasses}
            />
          </FormField>

          <FormField label="Email">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="unit@example.com"
              required
              className={inputClasses}
            />
          </FormField>

          <FormField label="Password" hint="Minimum 6 characters.">
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Set a login password"
              required
              className={inputClasses}
            />
          </FormField>

          <FormField label="Unit Type">
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: "AMBULANCE", label: "Ambulance", icon: FaAmbulance },
                { value: "POLICE", label: "Police", icon: FaShieldAlt },
                { value: "FIRE_BRIGADE", label: "Fire Brigade", icon: FaFireExtinguisher },
              ].map((option) => {
                const Icon = option.icon;
                const active = formData.unitType === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, unitType: option.value })
                    }
                    className={`flex flex-col items-center gap-2 rounded-xl border px-3 py-3.5 text-sm font-medium transition-all ${
                      active
                        ? "border-emerald-500 bg-emerald-50/70 text-emerald-700 ring-2 ring-emerald-500/20"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <Icon className={`text-lg ${active ? "text-emerald-600" : "text-slate-400"}`} />
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          </FormField>

          <FormField label="Initial Location">
            <div className="relative">
              <FaMapMarkerAlt className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <select
                name="areaName"
                value={formData.areaName}
                onChange={handleChange}
                className={`${inputClasses} appearance-none pl-10 pr-10 cursor-pointer`}
              >
                {areaOptions.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
              <FaChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400" />
            </div>
          </FormField>

          <div className="pt-2">
            <PrimaryButton type="submit" disabled={loading} icon={FaPlusCircle}>
              {loading ? "Creating Unit..." : "Create Emergency Unit"}
            </PrimaryButton>
          </div>
        </form>
      </Card>
    </DashboardLayout>
  );
};

export default CreateUnit;
